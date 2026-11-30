# Design — Projeto Transformar (landing page)

Direção: **calma, acolhedora e clara**. Parte da marca atual (logo azul/verde, fundo azul-noite, Cormorant + DM Sans).
Não foi baseada em comparação com sites reais (UXKIN não conectado).
Só tema escuro.

## Cores
| Token | Valor | Papel | Contraste |
|---|---|---|---|
| --night | #070d1a | fundo da página | |
| --card | #111d33 | superfícies | |
| --card2 | #162040 | superfície em destaque | |
| --border / --border2 | branco 7% / 13% | divisórias e contornos | |
| --text | #eef2ff | texto principal | 17,4:1 no fundo |
| --muted | #a7b4d1 | texto de apoio | 8,1:1 no card |
| --faint | #8190b0 | legendas e rodapé | 5,3:1 no card |
| --teal | #2dd4aa | cor principal: ações e foco | 8,9:1 no card |
| --blue | #5b9cf6 | links e apoio | 6,0:1 no card |
| --gold | #e8c97a | acento único: categoria casal e preço | 10,5:1 no card |
| --on-primary | #070d1a | texto sobre o botão principal | 10,3:1 no verde |
| --error | #ff9b8a | erro | 8,3:1 no card |
| --success / --warning | = teal / gold | estados | |

O degradê azul→verde (--grad) fica só no botão principal e no mapa/gráficos. Sem texto em degradê.

## Tipografia
- Títulos: Cormorant Garamond 400/600. Itálico em no máximo um título.
- Texto e interface: DM Sans 400/500/600.
- Escala (px / entrelinha): 14/1.5, 16/1.65, 18/1.65, 22/1.35, 28/1.25, 40/1.15, clamp(44–72)/1.08.
- Corpo mínimo 16px; legendas 14px; linhas de até 68 caracteres.

## Espaçamento
Base 8: 8, 16, 24, 32, 48, 64, 96. Seções: 96px no desktop, 64px no celular. Largura do conteúdo: 1100px.

## Forma e profundidade
Raios: 8 (campos), 16 (cards), 999 (botões). Uma sombra: 0 16px 40px rgba(0,0,0,.35).
Sem brilhos desfocados, ruído ou vidro decorativo.

## Componentes
- Botão principal: --grad, texto --on-primary; hover sobe 1px; desativado com 50% de opacidade.
- Secundário: contorno --border2, texto --text. Discreto: só texto em --blue.
- Foco visível em tudo: contorno 2px --teal, afastado 3px.
- Links: --blue, sublinhados dentro de texto.
- Campos (se houver): fundo --night, contorno --border2, raio 8.
- Cards: só quando agrupam uma escolha ou dado. Alinhamento à esquerda por padrão, exceto abertura e Instagram.
- Navegação: fixa, com atalho do Instagram e sem botão de inscrição (ele já está na abertura).
- Abertura: centralizada, com a logo grande como elemento principal.
- Bloco do Instagram: manter, com o degradê do Instagram (exceção às regras de degradê).
- Rodapé: contato, Instagram e aviso do CVV (188).
- Imagens ficam em assets/ (sem base64 no HTML).

## Imagens e ícones
Ícones de linha (traço 1.8), um só estilo, sem emoji. Foto real do idealizador. Vídeo no topo com
imagem de capa, desligado quando o usuário pede menos movimento. Capturas da ficha só com dados fictícios.

## Movimento
Abertura com a logo flutuando, halo e anéis pulsando e pontos de luz subindo; entrada em sequência; seções surgem na rolagem;
barra de progresso; brilho no botão principal. Tudo desligado quando o aparelho pede menos movimento.
Esses efeitos são exceção à regra de não usar brilhos decorativos.
