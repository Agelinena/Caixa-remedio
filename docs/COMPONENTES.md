# Componentes

Lista do que precisa para montar **uma caixa** (7 dias), na versão atual (firmware 0.2.1, modelo 3D v3).
A pinagem e a ligação de cada item estão em [LIGACOES.md](LIGACOES.md).

## Obrigatórios

| Componente | Qtd | Observação |
|---|---|---|
| **ESP32 DevKit V1**, 30 pinos, USB-C (chip USB CP2102) | 1 | É a placa usada no projeto. Os pinos 16 e 17 aparecem como **RX2** e **TX2** na serigrafia |
| **Reed switch**, vidro 14 × 2,2 mm, normalmente aberto | 7 | Compre 9–10: o vidro quebra fácil ao dobrar as pernas |
| **Ímã de neodímio**, disco 5 × 1 mm | 7 | Kit de 10. Se o reed não fechar, empilhe 2 |
| **LED 5 mm** (vermelho, amarelo ou verde) | 7 | Azul ou branco pedem resistor de 100 Ω |
| **Resistor 330 Ω** | 7 | Um por LED |
| **Buzzer ativo** 3–5 V | 1 | Tem que ser **ativo**: ligado direto em 3V3 e GND, ele apita sozinho |
| **Botão tátil 6 × 6 mm** (altura ~5 mm) | 1 | É o tamanho que o encaixe da caixa espera |
| **Cabo USB-C de dados** + **fonte USB 5 V / 1 A** | 1 | O cabo grava o firmware; a fonte alimenta a caixa no dia a dia |
| **Fio fino** 26–30 AWG | alguns metros | Emenda das pernas dos reeds e ligações |
| **Filamento PLA ou PETG** | ~150 g | Corpo, base e 7 tampas (ver [MONTAGEM-CAIXA.md](MONTAGEM-CAIXA.md)) |

## Recomendados

| Componente | Qtd | Para quê |
|---|---|---|
| **Módulo RTC DS3231** (ZS-042) | 1 | Guarda a hora quando falta internet ou energia. Sem ele a caixa funciona, mas só acerta a hora pela internet |
| **Bateria LIR2032** | 1 | Para o RTC. Se usar CR2032 comum (não recarregável), tire o resistor de carga do módulo |
| **Placa perfurada** ~24 × 28 mm | 1 | Para soldar os resistores e as emendas. A caixa tem um berço para ela |
| **Termorretrátil fino**, **solda**, **cola quente** | — | Emendas e firmar os fios |

## Só para testar

- **Protoboard** e **jumpers** (macho-fêmea para os pinos do ESP32).
- **Multímetro**: achar a posição do ímã sobre o reed e conferir ligações.

## Opcionais

| Componente | Quando |
|---|---|
| **Transistor BC547** + **resistor 1 kΩ** | Se o buzzer ficar baixo ligado direto no ESP32 (o transistor dá 5 V a ele) |

## Não usamos mais

| Item | Por quê |
|---|---|
| 74HC595 / CD4511 | Os LEDs vão direto nos pinos do ESP32. O CD4511 é decodificador de display de 7 segmentos e não acende um LED por vez |
| Resistores de 10 kΩ (pull-up) | Desde o firmware 0.2.1 todas as entradas usam o pull-up interno |
| Parafusos M3 | A caixa fecha por encaixe |
| Pedaço de filamento como pino | A dobradiça das tampas é de encaixe |
| Biblioteca WiFiManager | O Wi-Fi é configurado pelo app |
