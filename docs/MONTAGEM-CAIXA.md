# Imprimir e montar a caixa (modelo 3D v3)

O modelo é paramétrico, em OpenSCAD: [`cad/caixa_remedios.scad`](../cad/caixa_remedios.scad). Os STLs prontos
estão em [`cad/stl/`](../cad/stl/). Detalhes de cada medida e parâmetro em [DOCUMENTACAO.md](DOCUMENTACAO.md),
seção 8.

> A v2 foi impressa e aprovada. A **v3 (esta) ainda não foi impressa**: as folgas dos encaixes podem
> precisar de ajuste (ver [Ajustes finos](#ajustes-finos)).

## Como fica

| Montada | Aberta |
|---|---|
| ![Caixa montada](../cad/preview/previa_montada.png) | ![Caixa aberta](../cad/preview/previa_aberta.png) |

| Componentes por baixo (sem a base) | Caixa transparente |
|---|---|
| ![Componentes vistos de baixo](../cad/preview/previa_componentes_baixo.png) | ![Componentes na caixa transparente](../cad/preview/previa_componentes_transparente.png) |

| Reed deitado e pernas por dentro da parede | Corte: vidro do reed logo abaixo do ímã |
|---|---|
| ![Reed visto de frente](../cad/preview/previa_reed_frente.png) | ![Corte no reed](../cad/preview/previa_reed_zoom.png) |

Os componentes nessas imagens são desenhos aproximados.

## Peças

| Arquivo | O que é | Como imprimir |
|---|---|---|
| `caixa_corpo.stl` | corpo (153 × 47,5 × 49 mm) | do jeito que está no STL (de cabeça para baixo), **sem suporte** |
| `caixa_tampas_x7.stl` | as 7 tampas (DOM…SAB) | topo na mesa (o dia sai gravado), sem suporte |
| `caixa_base.stl` | tampa de baixo | placa na mesa |
| `teste_*_1dia.stl` | corpo, tampa e base de **1 dia só** | imprima estes antes, para testar os encaixes |

Sugestão: PLA ou PETG, camada 0,2 mm (0,12–0,16 mm deixa os cliques melhores), 3 paredes, bico 0,4.
O corpo cabe numa mesa de 165 mm (Ender 2 Pro) ou maior.

## Montagem

1. **Reeds** (um por compartimento): emende um fio fino em cada perna, dobre as pernas para baixo a ~2 mm
   do vidro, passe os fios pelos **dois furos no topo da parede frontal** e puxe por baixo até o vidro
   deitar no canal. Gota de cola quente na saída dos furos, por dentro.
2. **Ímãs**: prense um em cada tampa, no bolsão por baixo (fica deslocado do centro de propósito: no meio
   do reed o ímã não aciona).
3. **LEDs**: entram por dentro, nos furos da parede frontal de baixo; o aro assenta no rebaixo.
4. **ESP32**: incline a placa, enfie a ponta do USB no rasgo da parede esquerda (o conector fica no furo)
   e gire até o gancho da outra ponta clicar. Componentes para cima, pinos para baixo.
5. **RTC e placa perfurada**: clicam nos berços ao lado do ESP32.
6. **Botão** (tátil 6 × 6) no bolso atrás da lingueta da parede direita; **buzzer** no clipe em C, junto
   dos furos de som.
7. Ligue tudo conforme [LIGACOES.md](LIGACOES.md).
8. **Base**: pressione até clicar. Para abrir, use uma moeda no rebaixo do lado esquerdo.
9. **Tampas**: com a tampa em pé atrás da caixa, empurre o eixo dela para dentro do grampo até clicar.
   Para tirar, puxe a tampa aberta para trás.

## Posição do ímã (teste antes de imprimir tudo)

Ligue um reed no multímetro (continuidade), deite-o na mesa e passe o ímã por cima, a ~0,5 mm, do centro
para a ponta. Anote a quantos mm do centro ele fecha firme e ponha esse valor em `mag_dx` no `.scad`
(hoje 4,5 mm, não medido).

## Ajustes finos

Mude no topo de `cad/caixa_remedios.scad` e gere de novo (abaixo).

| Problema | Parâmetro |
|---|---|
| Tampa apertada / solta no compartimento | `sk_gap` (0,15 → 0,2 / 0,1) |
| Clique da frente fraco / duro | `snap_b` (0,55 → 0,65 / 0,45) |
| Dobradiça sai fácil / não entra | `mouth` (2,7 → 2,5 / 2,9) |
| Reed não aciona | `mag_dx`, ou `mag_stack = 2` (dois ímãs) |
| Medidas do ESP32 diferentes | `esp_l`, `esp_w` |
| Furo das pernas do reed apertado | `reed_hole` (2,2 → 2,5) |

## Gerar STLs e imagens de novo

Precisa do [OpenSCAD 2021.01](https://openscad.org/downloads.html).

```bash
openscad -o cad/stl/caixa_corpo.stl      -D 'part="body"' cad/caixa_remedios.scad
openscad -o cad/stl/caixa_base.stl       -D 'part="base"' cad/caixa_remedios.scad
openscad -o cad/stl/caixa_tampas_x7.stl  -D 'part="lids"' cad/caixa_remedios.scad
openscad -o cad/stl/teste_corpo_1dia.stl -D n=1 -D 'part="body"' cad/caixa_remedios.scad
openscad -o cad/stl/teste_tampa_1dia.stl -D n=1 -D 'part="lid1"' cad/caixa_remedios.scad
openscad -o cad/stl/teste_base_1dia.stl  -D n=1 -D 'part="base"' cad/caixa_remedios.scad
node cad/stl_binario.js cad/stl/*.stl    # STL binário (o Creality Print recusa o de texto)
```

Para ver as peças, abra o `.scad` no OpenSCAD e troque `part` no topo (`assembly`, `open`, `components`,
`ghost`, `comp_cut`…). A lista completa está no cabeçalho do arquivo.
