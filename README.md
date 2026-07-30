# 🎮 Boulado Studio's / BouladoS — Portal + 2 Sites

## 📁 Estrutura de Arquivos

```
├── index.html      ← Portal de entrada (2 banners: Studio e Pessoal)
├── studio.html     ← Site do Boulado Studio's (tema AZUL)
├── personal.html   ← Site pessoal do BouladoS / Gabriel de Lima (tema VERMELHO)
├── style.css       ← Design compartilhado pelos 3 sites (com sistema de temas)
├── script.js       ← Interatividade compartilhada (loader, idioma, filtros, etc.)
├── i18n.js         ← Dicionário de textos em Inglês/Português (edite aqui as traduções)
├── gabriel2.png / davi.jpeg / neva.jpeg
└── README.md
```

**Importante:** o arquivo que abre primeiro (`index.html`) agora é o **portal**. Ele mostra os
dois banners — clicar no do Boulado Studio's leva para `studio.html`, e clicar no do
BouladoS (com sua foto) leva para `personal.html`.

---

## 🌐 Idioma (PT / EN)

O botão com o ícone de globo (canto do menu) alterna entre Inglês (padrão) e Português em
qualquer um dos 3 sites, e a escolha fica salva no navegador. Todos os textos ficam no
arquivo **`i18n.js`** — para editar uma frase, procure a chave (ex: `"hero.sub"`) e altere o
texto dentro de `en: {...}` e/ou `pt: {...}`.

---

## 🔗 Links que você precisa colocar

Procure por `SEU-LINK-AQUI`, `SEU-USUARIO-AQUI` ou `SEU-FORMULARIO-AQUI` dentro dos arquivos
`studio.html` e `personal.html` — são os pontos marcados com comentários tipo
`<!-- COLOQUE O LINK ... AQUI -->`. Isso inclui:

- Discord (servidor do estúdio e/ou seu perfil pessoal)
- Twitter / X (do estúdio, sua conta pessoal, e da equipe)
- O link do formulário de "Seja Contratado" (studio.html, seção antes do rodapé)
- O link dos seus documentos técnicos (personal.html, aba "Informações Técnicas")
- Os links de cada projeto (studio.html e personal.html) e das redes sociais de cada
  membro da equipe

---

## 🖼️ Sobre as imagens do portfólio pessoal

Como você ainda não me enviou fotos dos seus projetos pessoais, `personal.html` usa imagens
de banco de imagens só como espaço reservado (placeholder), com nomes tipo
"Nome do Projeto Principal 1". Basta trocar o `src` de cada `<img>` pela imagem real do
projeto e o texto pelo nome/descrição verdadeiros. A aba **Misc** funciona como uma segunda
galeria "escondida": ela não aparece na navegação principal, só quando alguém clica no botão
"Mostrar Projetos Misc" dentro da aba Projetos.

Os banners do portal (`index.html`) também são apenas texto estilizado (não há um arquivo de
logo em imagem enviado) — se você tiver artes prontas para os dois banners, me envie que eu
troco pelos arquivos de imagem reais.

---

## 🎨 Cores dos temas

Em `style.css`, logo no topo:
```css
[data-theme="studio"]   { --gold: #2E6FE0; ... } /* Azul — Boulado Studio's */
[data-theme="personal"] { --gold: #C0392B; ... } /* Vermelho — BouladoS */
```
A cor de destaque de cada site é controlada por esse único bloco — troque o valor hexadecimal
para ajustar o tom de azul/vermelho.

---

## 🚀 Publicar no GitHub Pages

1. Suba todos os arquivos acima para um repositório
2. Settings → Pages → Deploy from a branch → main → / (root)
3. Acesse `https://seu-usuario.github.io/seu-repositorio` — vai abrir direto no portal

---

## 📧 Formulário de Contato

Continua usando Formspree (não envia e-mails de verdade até você configurar). Veja
`action="https://formspree.io/f/..."` em cada `<form>` e troque pelo seu próprio endpoint em
[formspree.io](https://formspree.io).

---

**Boulado Studio's & BouladoS** 🎮
