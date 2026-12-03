# Bergadose — caixa de remédios inteligente (IoT)

Caixa semanal com ESP32: acende a luz do dia, apita na hora do remédio, **percebe sozinha
quando a tampa certa é aberta** (reed switch + ímã) e avisa o cuidador se a dose atrasar.
Projeto final da cadeira de IoT.

> É um **lembrete**, não um dispositivo médico.

![Pinagem do ESP32](docs/img/pinagem-esp32.svg)

## Comece aqui

| Para… | Leia |
|---|---|
| Saber o que comprar | [docs/COMPONENTES.md](docs/COMPONENTES.md) |
| Ligar tudo no ESP32 (pinagem, diagramas, ordem de teste) | [docs/LIGACOES.md](docs/LIGACOES.md) |
| Gravar o firmware, instalar o app, primeiro uso, botão | [docs/GRAVAR-E-USAR.md](docs/GRAVAR-E-USAR.md) |
| Imprimir e montar a caixa, ajustar os encaixes | [docs/MONTAGEM-CAIXA.md](docs/MONTAGEM-CAIXA.md) |
| Entender as decisões, a máquina de estados, a API e o modelo 3D a fundo | [docs/DOCUMENTACAO.md](docs/DOCUMENTACAO.md) |

Versões atuais: **firmware 0.3.0** e **app 0.2.0** (arquivos prontos em **Releases**, à direita no GitHub).

### Estado

| Parte | Situação |
|---|---|
| Firmware | compila no GitHub Actions; a 0.2.0 rodou na placa (Wi-Fi configurado pelo app); a 0.2.1 e os componentes ligados ainda não foram testados |
| App Android | compila no GitHub Actions; configuração do Wi-Fi usada com a placa; agenda, alarme e histórico ainda não testados |
| Caixa 3D | v2 impressa e aprovada; v3 (reed deitado, dobradiça de encaixe) ainda não impressa |
| Montagem completa | não testada |

### Pastas

| Pasta | O que tem |
|---|---|
| `firmware/Bergadose/` | Programa do ESP32 (abre no Arduino IDE; também compila com PlatformIO) |
| `app/` | App Android (Flutter) |
| `cad/` | Modelo 3D (OpenSCAD), STLs prontos e imagens de prévia |
| `docs/` | Guias acima; `docs/img/` tem os diagramas e, em `docs/img/fonte/`, os scripts que os geram |
| `.github/workflows/` | Compilação automática do firmware e do APK |

## Como funciona

```
 Tampa aberta (reed) ─┐
 Botão ───────────────┤                ┌─> LEDs (1 GPIO cada)
 RTC DS3231 ──────────┼──> ESP32 ──────┼─> Buzzer
                      │      │         └─> Telegram do cuidador (internet)
                      │      └── Wi-Fi da casa ── API HTTP :8080 ── App no celular
```

- **A caixa decide sozinha.** Agenda, alarme, luzes e histórico ficam no ESP32 e funcionam sem
  internet. O RTC guarda a hora; quando há internet, ela é acertada pelo NTP.
- **O app** configura a agenda, mostra o estado e o histórico, e agenda lembretes no próprio celular
  (tocam mesmo com o app fechado ou longe de casa).
- **O cuidador** recebe mensagem no Telegram, enviada pela própria caixa, quando a dose atrasa ou o
  dia termina sem a dose. Não precisa de servidor.

### Ciclo de cada dose

| Estado | Quando | Caixa | App / cuidador |
|---|---|---|---|
| Aguardando | antes da hora | luz apagada | — |
| Alarme | chegou a hora | luz do dia acesa, bipes a cada 5 min (botão silencia) | notificação no celular |
| Atrasada | passou a tolerância (30 min) | luz piscando, bipes continuam | "já tomou?" no celular + Telegram |
| Tomada | abriu a tampa certa | luz apaga, bipe de confirmação | registro com a hora |
| Perdida | virou o dia sem abrir | — | Telegram + registro |

- Abrir até 60 min **antes** da hora conta como tomada.
- Abrir a **tampa errada** durante o alarme: a luz certa pisca rápido e fica registrado.
- **Reabastecer** (no app): acende todas as luzes por 10 min e as aberturas não contam.

### Botão da caixa

| Toque | Ação |
|---|---|
| Curto | Silencia o alarme (a luz continua) |
| 3 segundos | Libera conectar um celular novo (luzes correm por 2 min) |
| 10 segundos (bipe longo, soltar) | Apaga só o Wi-Fi e volta à rede de configuração |
| 20 segundos (dois bipes longos, soltar) | Apaga tudo (Wi-Fi, pareamento, agenda, histórico) |

## Primeiro uso

1. Grave o firmware e instale o app ([guia](docs/GRAVAR-E-USAR.md)).
2. Ligue a caixa: a luz do meio pisca. No celular, entre na rede **Bergadose-XXXX** (senha `bergadose`).
3. No app, toque em **Procurar caixa**, escolha o Wi-Fi da casa e digite a senha ali mesmo.
4. Volte o celular para o Wi-Fi da casa e toque em **Concluir**.
5. Na aba **Agenda**, cadastre os remédios e horários e toque em **Gravar na caixa**.

## API da caixa (porta 8080)

Todas as rotas, menos `info` e `parear`, pedem o cabeçalho `X-Token` recebido no pareamento.

| Rota | Função |
|---|---|
| `GET /api/info` | identifica a caixa (usado na busca) |
| `POST /api/parear` | entrega o token (primeira vez, caixa sem Wi-Fi, ou após segurar o botão 3 s) |
| `GET /api/wifi/redes` | redes que a caixa enxerga (só sem Wi-Fi configurado) |
| `POST /api/wifi` `{"ssid","senha"}` | testa e, se conectar, salva o Wi-Fi da casa |
| `GET /api/wifi` | andamento: `nada`, `conectando`, `ok` (com `ip`) ou `falhou` (com `erro`) |
| `GET /api/estado` | dia, estado da dose, tampas, alarme tocando, Wi-Fi |
| `GET/PUT /api/config` | agenda e ajustes (JSON) |
| `GET /api/eventos?limite=N` | histórico, mais recente primeiro |
| `POST /api/tomei` · `/api/silenciar` · `/api/teste` | ações |
| `POST /api/reabastecer` `{"min":10}` | modo reabastecer (0 encerra) |
| `POST /api/hora` `{"epoch":...}` | acerta o relógio |
| `POST /api/telegram/chat` · `/api/telegram/teste` | configurar o aviso ao cuidador |
