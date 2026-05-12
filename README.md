# Sticker Booth · icons4u

App web mobile-first onde colaboradores da icons4u tiram uma foto e geram uma figurinha no estilo Panini clássico de Copa do Mundo. Todas as figurinhas vão para uma galeria coletiva da agência.

---

## Stack

- **Framework**: Next.js (App Router) + TypeScript
- **Estilos**: Tailwind CSS + shadcn/ui
- **Renderização do card**: Konva.js (`react-konva`)
- **Backend (futuro)**: Supabase (auth + storage + database)
- **Deploy**: Vercel (HTTPS obrigatório para câmera)

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) — redireciona para `/preview`.

Para testar câmera (Fase 2+), use HTTPS:

```bash
npm run dev -- --experimental-https
```

---

## Estrutura de pastas

```
app/
  (auth)/login/        ← autenticação (Fase 3)
  (app)/
    preview/           ← Fase 1: validação visual
    create/            ← Fase 2: câmera + formulário
    gallery/           ← Fase 4: galeria coletiva
  actions/             ← server actions
  api/
components/
  ui/                  ← shadcn
  sticker/             ← StickerCard, StickerForm
  camera/              ← CameraCapture (Fase 2)
lib/
  supabase/            ← client, server, middleware (Fase 3)
hooks/
types/
docs/
  references/          ← imagens de referência Panini
```

---

## Roadmap

| Fase | Status | Descrição |
|------|--------|-----------|
| 1 | ✅ Feito | Card estático com Konva — validação visual |
| 2 | ⏳ Próxima | Câmera + formulário (name, cargo, cor, número) |
| 3 | 🔜 | Supabase (auth @icons4u.com.br + storage) |
| 4 | 🔜 | Galeria coletiva com filtros |
| 5 | 🔜 | Share Instagram/WhatsApp, download PNG, animação |

---

## Deploy

1. Crie um projeto em [vercel.com](https://vercel.com)
2. Conecte o repositório
3. Configure as variáveis de ambiente do Supabase (Fase 3+)
4. Pronto — URL pública com HTTPS automático
