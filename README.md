# Portfólio — Guilherme Vinícius

Portfólio pessoal de desenvolvedor com uma identidade visual original de fantasia subterrânea em pixel art. O projeto combina uma atmosfera gamer e sombria com navegação clara, boa legibilidade e apresentação profissional.
<img width="1916" height="966" alt="image" src="https://github.com/user-attachments/assets/2325f0bf-d37c-4484-9cd4-5d568be2a594" />

![Prévia da arte principal do portfólio](public/art/hero-wanderer.webp)

## Funcionalidades

- Hero imersivo com arte original em pixel art
- Fundo animado com vagalumes e partículas luminosas
- Navegação responsiva com menu mobile
- Inventário de tecnologias com cards interativos
- Carrossel horizontal de projetos com scroll, snap, controles e indicador de progresso
- Links para GitHub, LinkedIn e contato por e-mail
- Animações de entrada com suporte a `prefers-reduced-motion`
- Layout responsivo para desktop, tablet e mobile
- Metadados básicos para SEO e compartilhamento

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- Oxlint

## Como executar

Requisitos: Node.js e npm instalados.

```bash
cd portifolio
npm install
npm run dev
```

O Vite informará no terminal o endereço local da aplicação, normalmente `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build otimizado para produção |
| `npm run preview` | Executa uma prévia local do build |
| `npm run typecheck` | Valida os tipos TypeScript |
| `npm run lint` | Analisa o código com Oxlint |

## Estrutura do projeto

```text
src/
├── components/
│   ├── effects/       # Vagalumes e efeitos de ambientação
│   ├── layout/        # Navbar e rodapé
│   ├── sections/      # Hero, Skills, Projetos e Contato
│   └── ui/            # Componentes reutilizáveis
├── data/              # Projetos, skills e redes sociais
├── styles/            # Tema, responsividade e animações
├── types/             # Interfaces TypeScript compartilhadas
├── App.tsx             # Composição principal da aplicação
└── main.tsx            # Ponto de entrada do React

public/
├── art/                # Arte principal do hero
└── img/                # Imagens dos projetos
```

## Personalização

O conteúdo do portfólio fica centralizado em [`src/data/portfolio.ts`](src/data/portfolio.ts). Nesse arquivo é possível alterar:

- Tecnologias e categorias
- Projetos, descrições e imagens
- Links de repositórios e demonstrações
- GitHub, LinkedIn e endereço de contato

As imagens dos projetos devem ser colocadas em `public/img`. A identidade visual, os breakpoints e as animações ficam em [`src/styles/index.css`](src/styles/index.css).

## Validação antes de publicar

```bash
npm run typecheck
npm run lint
npm run build
```

## Direção visual

A interface foi inspirada em atmosferas de fantasia melancólica e jogos de exploração, utilizando ruínas, névoa, tons azulados e elementos luminosos. A arte e os componentes são originais e não reproduzem personagens ou recursos de jogos existentes.
