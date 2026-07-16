# Portfólio — Guilherme Vinícius

Portfólio pessoal com uma direção visual original de fantasia subterrânea em pixel art. A interface combina atmosfera gamer, legibilidade profissional e animações sutis.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion

## Executando localmente

```bash
npm install
npm run dev
```

## Validação

```bash
npm run typecheck
npm run lint
npm run build
```

## Estrutura

```text
src/
├── components/
│   ├── effects/       # Vagalumes e ambientação
│   ├── layout/        # Navbar e Footer
│   ├── sections/      # Hero, Skills, Projetos e Contato
│   └── ui/            # Componentes reutilizáveis
├── data/              # Conteúdo editável do portfólio
├── styles/            # Tema, responsividade e animações
├── types/             # Tipos compartilhados
├── App.tsx
└── main.tsx
```

O conteúdo de skills, projetos e redes sociais pode ser alterado em `src/data/portfolio.ts`.
