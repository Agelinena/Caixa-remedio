# Ligações (pinagem e como conectar tudo)

Vale para o **firmware 0.2.1** e para a placa **ESP32 DevKit V1 de 30 pinos** (USB-C, CP2102). Se mudar
algum pino, mude também em [`firmware/CaixaRemedios/pins.h`](../firmware/CaixaRemedios/pins.h) e nesta página.

> **Nada disso foi testado com todos os componentes juntos ainda.** Monte primeiro na protoboard, aos
> poucos (ver [Ordem de montagem](#ordem-de-montagem-na-protoboard)).

## Mapa da placa

![Pinagem do ESP32 na caixa](img/pinagem-esp32.svg)

## Como ligar cada componente

![Como ligar cada componente](img/ligacoes.svg)

## Tabela por dia

| Dia | LED (pino → 330 Ω → LED → GND) | Reed (pino ↔ reed ↔ GND) |
|---|---|---|
| Domingo | **D13** | **D23** |
| Segunda | **D14** | **D25** |
| Terça | **D27** | **D26** |
| Quarta | **RX2** (GPIO 16) | **D32** |
| Quinta | **TX2** (GPIO 17) | **D33** |
| Sexta | **D18** | **D5** |
| Sábado | **D19** | **D15** |

## Demais componentes

| Componente | Ligação |
|---|---|
| **Botão** | uma perna no **D12**, a outra no **GND** |
| **Buzzer ativo** (direto) | **+** no **D4**, **−** no **GND** |
| **Buzzer com transistor** (opcional, mais alto) | D4 → 1 kΩ → base do BC547; emissor no GND; coletor no **−** do buzzer; **+** do buzzer no **VIN** |
| **RTC DS3231** | VCC → **3V3**, GND → **GND**, SDA → **D21**, SCL → **D22** (SQW e 32K soltos) |
| **Alimentação** | pelo próprio USB-C do ESP32 (fonte de 5 V / 1 A) |

## Pinos que **não** se usa

| Pino | Por quê |
|---|---|
| D34, D35, VP (36), VN (39) | Só entrada e **sem** resistor interno: o pino fica "flutuando" e o firmware lê lixo |
| D2 | Tem o LED azul da placa, que atrapalha a leitura |
| TX0, RX0 | São do USB (gravação e Monitor Serial) |
| EN, BOOT | Botões da própria placa |

## Cuidados

- **Todos os GND juntos**: ESP32, LEDs, reeds, botão, buzzer e RTC.
- **Nada em 5 V nos pinos**: o ESP32 trabalha em 3,3 V. Só o VIN tem 5 V (para o buzzer com transistor).
- **D12**: só o botão para o GND. Se algo puxar o D12 para o 3V3 enquanto a placa liga, ela não inicia.
- **D5 e D15** são pinos de boot, mas um reed para o GND não atrapalha (o D15 em LOW só esconde
  algumas mensagens no Monitor Serial).
- **Ao ligar**, o LED de segunda (D14) pode dar uma piscada rápida. É normal.
- **Reed**: o vidro quebra se a perna for dobrada rente a ele. Dobre a ~2 mm do vidro.
- Com 330 Ω cada LED puxa ~5 mA. Normalmente só um acende por vez.

## Ordem de montagem na protoboard

Grave o firmware antes (ver [GRAVAR-E-USAR.md](GRAVAR-E-USAR.md)) e abra o **Monitor Serial a 115200**.

1. **Só o ESP32** ligado no USB. No Monitor Serial deve aparecer `Caixa de remedios - firmware 0.2.1`,
   `Modo configuracao: rede 'CaixaRemedios-XXXX'` e, depois de 2 s, `Botao pronto`.
2. **1 LED** (D13 → 330 Ω → LED → GND). Pelo app, em Ajustes → **Testar luzes e som**, ele acende.
3. **Os 7 LEDs.** O mesmo teste acende um por um, de domingo a sábado.
4. **Buzzer** no D4. O teste também apita.
5. **Botão** no D12. Um toque curto dá um bipe.
6. **1 reed + ímã.** Aproxime e afaste o ímã: o app (aba Hoje) mostra a tampa abrindo e fechando.
7. **Os 7 reeds.**
8. **RTC.** No Monitor Serial aparece `RTC: ok` ao ligar.

### Se algo não funcionar

| Sintoma | O que conferir |
|---|---|
| O PC não vê a placa | Cabo USB-C que passa dados; driver CP210x |
| LED não acende | Perna longa do lado do resistor; GND ligado |
| Tampa sempre "aberta" | Reed no pino certo; outra perna no GND; ímã perto o bastante |
| Wi-Fi some sozinho | Monitor Serial: se aparecer `[evento] wifi_apagado`, o botão está sendo "apertado" (fio solto no D12) |
| Buzzer só dá um clique | Buzzer passivo: troque por um **ativo** |
| `RTC: ausente` | SDA/SCL trocados ou VCC no 5 V |
