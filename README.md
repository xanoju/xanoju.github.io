# Carlos Filipe Maschio — Portfólio Técnico (`xanoju.github.io`)

Site-portfólio profissional estático (HTML5, CSS3 e JavaScript puro) focado em **Inteligência Artificial Generativa**, **Modelagem & Impressão 3D** e **Desenvolvimento de Jogos (Godot 4.6 .NET / C#)**.

Inclui alternância de idioma **PT-BR / EN**, filtros por categoria, galeria lightbox com teclado, comparador interativo **Antes/Depois** (para ComfyUI) e seção dedicada ao **Ecossistema Modular Threadbound** (5 ferramentas independentes convergindo no jogo final).

## Estrutura do Projeto

```text
xanoju.github.io/
├── index.html                  # Estrutura semântica do site
├── css/
│   └── style.css               # Tema dark minimalista responsivo
├── js/
│   └── app.js                  # I18n, filtros, renderização JSON, lightbox e slider
├── projects.json               # Fonte única dos cards, textos PT/EN, links e contato
├── PROFILE_README.md           # Modelo pronto para o perfil especial xanoju/xanoju
└── assets/
    ├── docs/                   # Currículos em PDF (PT e EN)
    └── images/
        ├── threadbound/        # 22 capturas reais otimizadas em .webp
        └── placeholders/       # SVGs indicando onde salvar prints de ComfyUI, LLM e 3D
```

## Como atualizar projetos (sem mexer no HTML)

Edite apenas `projects.json`:
- **`profile`**: atualize `whatsapp`, `whatsappDisplay` e `linkedin`.
- **`projects[]`**: adicione, remova ou edite itens (cada um tem blocos `pt` e `en`, `category`: `"games" | "ia" | "3d"`, `cover`, `images[]` e `repoUrl`).
- **`compare`** (opcional): ativa automaticamente o slider interativo **Antes/Depois** no modal do card (já configurado no card de ComfyUI).

## Substituindo os placeholders

1. **Currículos PDF**: salve em `assets/docs/`:
   - `Carlos_Filipe_Maschio_CV_PT.pdf`
   - `Carlos_Filipe_Maschio_CV_EN.pdf`
2. **Imagens de IA e 3D**: salve suas fotos `.webp` (ou `.png`/`.jpg`) em `assets/images/placeholders/` e atualize o caminho correspondente em `projects.json`:
   - `comfyui-before.webp` e `comfyui-after.webp`
   - `llm-automation.webp`
   - `miniature-01.webp`, `miniature-02.webp`, `miniature-03.webp`

## Pré-visualização local

Como o site carrega `projects.json` via `fetch()`, abra usando um servidor HTTP local:

```powershell
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Publicação no GitHub Pages

1. Crie um repositório público chamado exatamente **`xanoju.github.io`** na sua conta GitHub.
2. Envie o conteúdo desta pasta para a branch `main`.
3. No GitHub: **Settings → Pages → Build and deployment → Deploy from a branch (`main` / `/ (root)`)**.
4. Em poucos minutos o portfólio estará publicado em **`https://xanoju.github.io`**.
