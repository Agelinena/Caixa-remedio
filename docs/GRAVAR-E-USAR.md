# Gravar o firmware, instalar o app e usar

## 1. Gravar o firmware no ESP32

### Opção A — Arduino IDE (a que usamos)

1. **Pacote do ESP32** (só na primeira vez): *Arquivo → Preferências → URLs adicionais para Gerenciadores de
   Placas*: `https://espressif.github.io/arduino-esp32/package_esp32_index.json`. Depois *Ferramentas → Placa →
   Gerenciador de Placas* → instalar **esp32** (Espressif Systems).
2. **Bibliotecas** (*Ferramentas → Gerenciar Bibliotecas*): **RTClib** (Adafruit, aceite as dependências) e
   **ArduinoJson** (Benoit Blanchon, versão **7.x**).
3. Abra [`firmware/Bergadose/Bergadose.ino`](../firmware/Bergadose/Bergadose.ino). O código
   fica nas abas **main.cpp** (tudo) e **pins.h** (pinagem); o `.ino` é quase vazio de propósito.
4. Em *Ferramentas*:

   | Opção | Valor |
   |---|---|
   | Placa | **ESP32 Dev Module** |
   | Partition Scheme | **Minimal SPIFFS (1.9MB APP with OTA/190KB SPIFFS)** — o padrão não tem espaço |
   | Erase All Flash Before Sketch Upload | **Disabled** — senão apaga o Wi-Fi e a agenda |
   | Upload Speed | 921600 (se der erro, 115200) |
   | Porta | a COM / `/dev/ttyUSB0` do ESP32 |

5. **Carregar** (seta →). Se parar em `Connecting....`, segure o botão **BOOT** da placa até começar a gravar.
6. **Monitor Serial** a **115200**, aperte **EN**: aparece `Bergadose - firmware 0.3.0`.

O PC não vê a placa? Use um cabo USB-C que passe dados e instale o driver **CP210x** (Silicon Labs).

Se a compilação der erro com o pacote esp32 3.x, instale a versão **2.0.17** no Gerenciador de Placas (é a
que o GitHub Actions usa) e mande o erro para o grupo.

### Opção B — pelo navegador, sem instalar nada

1. Baixe os 4 arquivos da última release `fw-v...` em **Releases** (lado direito do repositório no GitHub):
   `bootloader.bin`, `partitions.bin`, `boot_app0.bin`, `caixa-firmware.bin`.
2. No Chrome ou Edge, abra <https://espressif.github.io/esptool-js/>, *Baudrate* 460800, **Connect**.
3. Adicione os arquivos nestes endereços e clique em **Program**:

   | Endereço | Arquivo |
   |---|---|
   | `0x1000` | bootloader.bin |
   | `0x8000` | partitions.bin |
   | `0xe000` | boot_app0.bin |
   | `0x10000` | caixa-firmware.bin |

   Use **Erase Flash** só se quiser zerar a placa: ele apaga o Wi-Fi e a agenda.

### Opção C — PlatformIO

```bash
pip install platformio
pio run -d firmware -t upload     # grava pelo USB
pio device monitor -d firmware    # Monitor Serial
```

## 2. Instalar o app (Android)

Baixe o APK da última release `app-v...` em **Releases** e instale no celular (o Android pede para permitir
"instalar apps desconhecidos"). Se já houver uma versão instalada e o Android recusar, desinstale a antiga.

## 3. Primeiro uso

1. Ligue a caixa. Sem Wi-Fi configurado, **o LED do meio (quarta) pisca devagar**.
2. Nas configurações do celular, entre na rede **Bergadose-XXXX**, senha **`bergadose`**. Se o Android
   avisar que a rede não tem internet, escolha continuar conectado.
3. No app, toque em **Procurar caixa**. Ele abre a tela **Wi-Fi da caixa**: escolha o Wi-Fi da casa
   (só 2,4 GHz) e digite a senha. A caixa testa a senha antes de salvar.
4. Quando o app pedir, volte o celular para o Wi-Fi da casa e toque em **Concluir**.
5. Na aba **Agenda**, cadastre os remédios, marque os dias e horários e toque em **Gravar na caixa**.
6. (Opcional) Em **Ajustes**, configure o aviso ao cuidador pelo Telegram.

## 4. Botão da caixa

| Segurar | O que faz |
|---|---|
| Toque curto | Silencia o alarme (a luz continua) |
| 3 s | Libera conectar um celular novo (luzes correm por 2 min) |
| 10 s (um bipe longo, soltar) | Apaga **só o Wi-Fi** e volta à rede de configuração |
| 20 s (dois bipes longos, soltar) | Apaga **tudo** (padrão de fábrica) |

O botão só passa a valer 2 s depois de ligar e de estar solto (proteção contra fio solto).

**Trocar o Wi-Fi:** segure 10 s, entre na rede `Bergadose-XXXX` e, no app, *Ajustes → Trocar o Wi-Fi da caixa*.

## 5. O que fica guardado

| Dado | Onde | Regravar o firmware apaga? |
|---|---|---|
| Wi-Fi, pareamento, agenda, estado do dia | NVS do ESP32 | **Não** (só "Erase All Flash" ou o botão) |
| Histórico de eventos | LittleFS | Não, a menos que o *Partition Scheme* mude |

## 6. Para quem vai mexer no código

- Firmware: [`firmware/Bergadose/main.cpp`](../firmware/Bergadose/main.cpp); pinos em
  [`pins.h`](../firmware/Bergadose/pins.h). Detalhes (máquina de estados, API, dados) em
  [DOCUMENTACAO.md](DOCUMENTACAO.md), seções 5 e 6, e a lista de rotas da API no [README](../README.md#api-da-caixa-porta-8080).
- App: Flutter em [`app/lib/`](../app/lib/). Para compilar localmente:
  ```bash
  cd app
  flutter create --platforms=android --org com.bergadose --project-name bergadose .
  cp -r android_extra/. android/
  flutter run
  ```
- **GitHub Actions** compila o firmware e o APK a cada push em `firmware/` ou `app/` (aba *Actions → Artifacts*).
  Uma tag `fw-vX.Y.Z` ou `app-vX.Y.Z` publica em **Releases**. Sem os secrets de assinatura
  (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`), o APK sai com chave de debug.

## Vindo da versão antiga ("Caixa de remédios", até 0.2.1)

Na 0.3.0 o projeto passou a se chamar **Bergadose**. O que muda para quem já usava:

- **App:** o APK novo é **outro app** (`com.bergadose.app`). Desinstale o antigo ("Caixa de remédios"),
  instale o novo e conecte de novo.
- **Firmware:** regravar a 0.3.0 **não apaga** o Wi-Fi, a agenda nem o pareamento (a área guardada na
  placa continua a mesma). Como o app novo não tem o pareamento antigo, segure o botão da caixa por
  **3 s** (as luzes correm) e toque em **Conectar** no app.
- **Rede de configuração:** agora é **Bergadose-XXXX**, senha **`bergadose`** (antes CaixaRemedios-XXXX,
  senha `remedios`).
- O app novo ainda reconhece placas com o firmware antigo, mas atualize as duas coisas juntas.
