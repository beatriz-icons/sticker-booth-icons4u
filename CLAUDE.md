# CLAUDE.md — Sticker Booth icons4u

> Instruções para o Claude Code trabalhando neste projeto.
> Leia este arquivo sempre antes de começar uma nova tarefa.

---

## Sobre o projeto

App web mobile-first onde colaboradores da icons4u tiram uma foto e geram uma figurinha no estilo Panini clássico de Copa do Mundo. Todas as figurinhas vão para uma galeria coletiva da agência.

**Leia sempre o `PRD.md` na raiz antes de iniciar uma nova fase ou feature.**

---

## Stack

- **Framework**: Next.js 14+ (App Router) + TypeScript
- **Estilos**: Tailwind CSS + shadcn/ui
- **Renderização do card**: Konva.js (`react-konva`) — NÃO use Canvas puro, Konva facilita muito texturas, sombras e efeito holográfico
- **Backend**: Supabase (auth + storage + database em um só)
- **Auth**: Magic link por e-mail `@icons4u.com.br` OU Google SSO do Workspace da agência
- **Deploy**: Vercel (HTTPS obrigatório para getUserMedia)

---

## Convenções de código

- **Linguagem do código**: inglês (nomes de variáveis, funções, componentes)
- **Linguagem da UI**: **português (PT-BR)** — textos visíveis para o usuário sempre em português
- **Componentes**: PascalCase, um componente por arquivo (ex.: `StickerCard.tsx`)
- **Hooks customizados**: prefixo `use` (ex.: `useCamera.ts`)
- **Server actions em arquivos separados**: `app/actions/*.ts`
- **Tipos**: defina em `types/` ou no próprio arquivo do componente se for local
- Use **shadcn/ui** sempre que possível antes de criar componente do zero

---

## Estrutura de pastas esperada

```
app/
  (auth)/login/
  (app)/
    gallery/
    create/
  actions/
  api/
components/
  ui/              ← shadcn
  sticker/         ← StickerCard, StickerPreview, StickerForm
  camera/          ← CameraCapture, RetakeButton
lib/
  supabase/        ← client, server, middleware
  konva/           ← helpers de renderização
hooks/
types/
```

---

## Identidade visual

- **Referência**: álbum Panini clássico de Copa do Mundo (sem usar logo/nome "Panini" oficial — risco de copyright)
- **Elementos do card**: moldura colorida, faixa de nome em destaque, espaço para escudo/badge, número da camisa, textura sutil, sombra, opção de brilho holográfico em cards especiais
- **Proporção do card**: aproximada de figurinha real (~5:7 vertical)
- **Marca icons4u**: presença sutil — canto inferior do card, não invasiva

---

## Roadmap de implementação

Trabalhe **uma fase por vez**. Não pule etapas. Valide visualmente antes de adicionar backend.

### Fase 1 — Card estático (começar aqui)
- Componente `StickerCard` com Konva
- Props: `photo`, `name`, `position`, `frameColor`, `badgeNumber`, `teamBadge?`
- Página `/preview` com dados mockados para validar estética
- **Sem câmera, sem backend ainda**

### Fase 2 — Câmera + Formulário
- `useCamera` hook usando `getUserMedia`
- Componente de captura com preview, botão tirar foto, botão refazer
- Fallback para upload de arquivo (iOS Safari é inconsistente)
- Formulário shadcn para nome, cargo, cor, número, badge
- Preview ao vivo do card enquanto o usuário preenche

### Fase 3 — Supabase (auth + storage)
- Setup do projeto Supabase
- Schema SQL com RLS policies (peça para eu gerar tudo junto)
- Restringir signup a domínio `@icons4u.com.br`
- Upload da imagem final gerada pelo Konva como PNG
- Tabela `stickers` com referência ao user

### Fase 4 — Galeria
- Rota `/gallery` com grid responsivo
- Lazy loading + thumbnails comprimidos
- Filtro por pessoa e por data
- Click abre modal com card em alta resolução

### Fase 5 — Nice-to-haves
- Share para Instagram Stories (Web Share API)
- Share para WhatsApp (link `wa.me/`)
- Download como PNG
- Animação "abrir pacotinho" com Framer Motion

---

## Regras importantes

### Câmera e HTTPS
- `getUserMedia` **exige HTTPS**. Em dev local, rodar com:
  ```bash
  next dev --experimental-https
  ```
  ou usar ngrok/Cloudflare Tunnel.
- iOS Safari pode negar acesso — sempre implementar fallback para `<input type="file" accept="image/*" capture="user">`.

### Performance
- Comprimir imagem no client antes de subir (use `browser-image-compression`).
- Gerar thumbnail + versão full; galeria usa thumb.
- Lazy load na galeria com `next/image`.

### Segurança / LGPD
- Consentimento explícito no primeiro login antes de permitir criar figurinha.
- Usuário deve conseguir **excluir sua própria figurinha** a qualquer momento.
- RLS no Supabase: usuário só escreve nas próprias figurinhas, lê todas da galeria.

### Não fazer
- ❌ Não usar `<form>` HTML sem controle — use React Hook Form + Zod
- ❌ Não armazenar credenciais Supabase no client além das públicas (anon key)
- ❌ Não usar Canvas API puro — use Konva
- ❌ Não fazer deploy sem HTTPS

---

## Como pedir ajuda ao Claude Code

Exemplos de bons prompts para este projeto:

- *"Leia PRD.md e CLAUDE.md. Estamos na Fase 1. Crie o componente StickerCard com Konva conforme especificado."*
- *"Estamos na Fase 3. Gere o schema SQL do Supabase com as tabelas e RLS policies, mais os client helpers em lib/supabase/."*
- *"Refatore o useCamera hook para incluir fallback de upload quando getUserMedia falhar."*

Sempre mencionar a **fase atual** ajuda a manter o foco.

---

## Checklist antes de fazer commit

- [ ] Rodou `npm run build` sem erros
- [ ] Rodou `npm run lint`
- [ ] Testou no mobile (DevTools ou device real)
- [ ] Se mexeu em câmera, testou em HTTPS
- [ ] Se mexeu em Supabase, validou RLS policies
- [ ] Textos da UI estão em PT-BR
