# IRELIA — The Blade Archive

Uma experiência de fã (não oficial) dedicada aos visuais da Irelia, de **League of Legends**.

## Versão 3 — Galeria cinematográfica

- **Seleção integrada à cena**: o carrossel de skins fica sobre a splash art principal; não há um catálogo distante em outra seção.
- **Arte em camadas**: a imagem nítida da skin fica em primeiro plano, enquanto uma segunda versão da mesma arte é ampliada e desfocada no fundo.
- **Tema dinâmico por skin**: cores e iluminação mudam no hero, cabeçalho, botões, galeria, história, seção de spotlight e rodapé.
- **Animações discretas**: transições de imagens, entrada do seletor, partículas estilizadas, parallax com ponteiro em desktop e revelação suave das seções ao rolar.
- **Acessibilidade**: navegação por teclado, feedback da seleção, suporte a `prefers-reduced-motion` e carrossel rolável em telas pequenas.
- **17 visuais individuais**, sem cromas; as versões Prestígio realmente distintas são mantidas.
- **História e dados por visual**: sinopses editoriais, preços históricos/de referência em RP, classificação e disponibilidade informativa.
- **Spotlights individuais**: o vídeo do YouTube muda de acordo com a skin selecionada. Quando o visitante troca a skin, o vídeo anterior é desmontado.

## Executar localmente

Este é um site estático. Abra `index.html` a partir de um servidor HTTP local, por exemplo:

```bash
python -m http.server 8080
```

Acesse `http://localhost:8080`.

## Estrutura

- `index.html`: estrutura da página.
- `styles.css`: estilos responsivos e sistema visual dinâmico.
- `app.js`: lista de skins, troca de tema, navegação e reprodução individual.

## Fontes e avisos

As splash arts são carregadas do CDN Data Dragon da Riot Games. Os preços de RP são **referências históricas**, não preços sincronizados com a loja do cliente; algumas skins de Prestígio não são vendidas por RP. As histórias são sinopses editoriais inspiradas nos universos das skins. Os vídeos pertencem aos criadores indicados nas páginas do YouTube e são incorporados por `youtube-nocookie.com` apenas após interação do visitante.

Projeto de fã não oficial, não afiliado nem endossado pela Riot Games. League of Legends, Irelia e os respectivos recursos visuais pertencem à Riot Games.


## Abertura cinematográfica (V4)

- Na abertura, três lâminas estilizadas cruzam a tela e rasgam um véu escuro, revelando a skin selecionada.
- É possível pular pelo botão **PULAR ABERTURA** ou pela tecla **Esc**.
- O rodapé inclui **REVER ABERTURA** para reproduzir novamente sem recarregar.
- A animação é feita com CSS + SVG local, sem vídeos pesados nem bibliotecas externas.
- **Som opcional (V4.2):** o botão **ATIVAR SOM** reinicia a abertura e sincroniza três efeitos originais de lâmina (whoosh metálico) e um impacto final. Os efeitos são sintetizados via Web Audio API, sem arquivos externos, em volume moderado.
- No primeiro acesso a animação toca silenciosa por causa das políticas de reprodução automática dos navegadores; **REVER ABERTURA COM SOM** no rodapé também permite ativar o áudio. O botão da abertura permite silenciar novamente.
- Pular a abertura interrompe imediatamente os sons em andamento.
- A preferência do sistema `prefers-reduced-motion` desativa a abertura automaticamente.