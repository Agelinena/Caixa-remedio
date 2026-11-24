# Caixa de remédios inteligente (IoT) — contexto para o Claude Code

Projeto final de uma cadeira de IoT (faculdade, Brasil). Caixa de remédios semanal com ESP32 que
indica o dia de tomar (LED), alerta (buzzer + app), **confirma a retirada por sensor de abertura
(reed switch + ímã em cada tampa)** e avisa um cuidador se a dose não for retirada.
Público-alvo do produto: pessoas com perda de memória, Alzheimer e esquecimento.

**Leia `docs/DOCUMENTACAO.md` antes de qualquer tarefa.** Ele tem decisões, hardware, pinagem,
modelo 3D, máquina de estados, arquitetura e pendências.

## Regras de trabalho
- Responda e comente código **em português (BR)**. O usuário é estudante, tom informal.
- Escopo atual = **MVP de fileira única (7 dias)**. A versão de 3 turnos é evolução futura; não
  complique o MVP por causa dela, mas mantenha o código fácil de expandir (arrays, constantes).
- O projeto é um **lembrete, não um dispositivo médico**. Não afirmar finalidade clínica.
- Dados de saúde: autenticação e regras de acesso por usuário em qualquer backend.
- A pinagem em `docs/DOCUMENTACAO.md` (seção 5) é a **fonte da verdade**. Não mude pinos sem
  atualizar o documento. Evite GPIO 0, 2, 5, 12, 15 (boot) e 34–39 (só entrada) para saídas.
- Não invente medidas de peças físicas. O que não foi medido está marcado como **ASSUMIDO**.
- Nada foi testado em hardware ainda. Não declare que algo "funciona" sem teste físico.

## Estrutura
```
CLAUDE.md
docs/DOCUMENTACAO.md          documentação completa (fonte da verdade)
docs/COMPONENTES.md, LIGACOES.md, GRAVAR-E-USAR.md, MONTAGEM-CAIXA.md   guias para o grupo
docs/img/                     diagramas SVG (pinagem, ligações); fonte/ tem os geradores (node)
cad/caixa_remedios.scad       modelo 3D paramétrico v3 (OpenSCAD 2021.01)
cad/stl/                      STLs gerados (corpo, base, 7 tampas, 3 peças de teste de 1 dia)
cad/preview/                  prévias (montada, aberta, interior, tampas, componentes, corte do reed)
cad/caixa_remedios_v2.scad    v2 (primeira impressão, pino de filamento) — só referência
cad/caixa_remedios_v1.scad    v1, com parafusos — só referência
cad/stl_binario.js            converte os STL do OpenSCAD para binário (deno)
firmware/                     ESP32: sketch CaixaRemedios/ (Arduino IDE) + platformio.ini (Actions)
app/                          app Flutter (Android); android_extra/ sobrepõe o android/ gerado no Actions
.github/workflows/            APK do app e .bin do firmware
```

## Comandos úteis
```bash
# Regenerar STLs (OpenSCAD 2021.01)
openscad -o cad/stl/caixa_corpo.stl      -D 'part="body"'  cad/caixa_remedios.scad
openscad -o cad/stl/caixa_base.stl       -D 'part="base"'  cad/caixa_remedios.scad
openscad -o cad/stl/caixa_tampas_x7.stl  -D 'part="lids"'  cad/caixa_remedios.scad
# Peça de teste de 1 dia
openscad -o cad/stl/teste_corpo_1dia.stl -D n=1 -D 'part="body"' cad/caixa_remedios.scad
openscad -o cad/stl/teste_tampa_1dia.stl -D n=1 -D 'part="lid1"' cad/caixa_remedios.scad
openscad -o cad/stl/teste_base_1dia.stl  -D n=1 -D 'part="base"'  cad/caixa_remedios.scad
```

## Próximas tarefas sugeridas (ordem)
1. Testar o firmware 0.2.1 na protoboard com todos os componentes (ordem em docs/LIGACOES.md).
2. Testar o fluxo de Wi-Fi pelo app 0.2.0 e a agenda com a caixa.
3. Medir a posição do ímã no reed (`mag_dx`) e o ESP32 real; imprimir o teste de 1 dia da v3.
4. Imprimir a caixa inteira e montar.
5. Ao mudar pinagem ou montagem: atualizar pins.h, docs/DOCUMENTACAO.md (seção 5), docs/LIGACOES.md e os diagramas (docs/img/fonte/).
