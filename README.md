# IRELIA · The Blade Archive

Landing page de fã não oficial de League of Legends, dedicada às skins da Irelia.

## Recursos

- 17 visuais oficiais (original + 16 skins), **sem cromas**. As versões Prestígio de 2019 e 2022 são listadas separadamente por serem skins distintas.
- Interface dinâmica por skin: paleta de cores, splash art em primeiro plano e fundo ampliado/desfocado.
- História/sinopse editorial, raridade, preço de referência em RP e disponibilidade histórica.
- Spotlight **individual** por skin, carregado sob demanda com player do YouTube. Ao trocar de skin, o vídeo anterior é desmontado.
- Layout adaptável para mobile e desktop, com suporte a navegação por teclado e preferência por movimento reduzido.

## Rodar localmente

O projeto não exige build ou instalações. Sirva a pasta usando um servidor estático, por exemplo:

```bash
python -m http.server 8080
```

Acesse `http://localhost:8080`.

## Arquivos

- `index.html`: estrutura semântica
- `styles.css`: estilos, motion, responsividade
- `app.js`: catálogo editorial e seleção de skin, arte, preços e vídeos

## Fontes e observações

- Artes: Riot Games — Data Dragon.
- Valores de RP e disponibilidade: valores de referência para consulta, não vinculados à loja em tempo real. Skins de Prestígio e exclusivas não têm um preço fixo em RP.
- Histórias: textos editoriais inspirados nos universos das skins, não transcrições oficiais.
- Spotlight: links públicos para os vídeos individuais dos criadores SkinSpotlights, Riot Games e Azusa. Ao dar play, o visitante inicia uma incorporação do YouTube (`youtube-nocookie.com`).

Projeto de fã não oficial, sem vínculo, patrocínio ou endosso da Riot Games. League of Legends, Irelia e os recursos visuais pertencem à Riot Games.