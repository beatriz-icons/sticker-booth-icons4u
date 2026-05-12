# PRD — Sticker Booth icons4u

> Web app para criar figurinhas estilo Panini a partir de fotos

| | |
|---|---|
| **Autora** | Bia — Head of Inovação, icons4u |
| **Versão** | 1.0 (draft) |
| **Data** | Abril 2026 |
| **Status** | Em definição |
| **Público-alvo** | Equipe icons4u (uso interno) |

---

## 1. Visão geral

O Sticker Booth icons4u é uma aplicação web mobile-first que permite à equipe da agência tirar uma foto e transformá-la em uma figurinha no estilo clássico do álbum Panini de Copa do Mundo. Cada figurinha criada é salva em uma galeria compartilhada da agência, construindo ao longo do tempo um "álbum icons4u" — uma brincadeira coletiva que reforça identidade de time e gera conteúdo compartilhável.

Além do valor cultural interno, o produto serve como demonstração de capacidade técnica e criativa para clientes, podendo ser adaptado posteriormente como ativação de marca em eventos.

---

## 2. Objetivos

### 2.1 Objetivos de produto
- **Engajamento interno**: criar uma experiência lúdica que fortaleça o senso de time na icons4u.
- **Álbum coletivo**: construir um álbum digital coletivo da agência ao longo do tempo.
- **Portfólio vivo**: servir como case demonstrável em pitches e propostas para clientes.

### 2.2 Métricas de sucesso
- **Adoção**: % da equipe icons4u que cria ao menos uma figurinha nos primeiros 30 dias.
- **Volume**: total de figurinhas criadas por mês após o lançamento.
- **Viralidade**: nº de compartilhamentos para redes sociais e WhatsApp.
- **Qualidade**: feedback qualitativo da equipe (pesquisa rápida pós-uso).

---

## 3. Usuários e cenários

### 3.1 Perfil do usuário
Colaboradores da icons4u — designers, estrategistas, devs, gestores — acessando principalmente pelo celular, em contextos informais (pausa no escritório, evento interno, happy hour, onboarding de novo colaborador).

### 3.2 Cenários de uso
- **Onboarding**: novo colaborador entra na agência e cria sua figurinha como rito de boas-vindas.
- **Evento interno**: durante uma confraternização, o time tira fotos e monta o álbum em conjunto.
- **Nostalgia**: alguém navega pela galeria para relembrar a equipe ao longo do tempo.
- **Demo**: líder mostra o produto para cliente como exemplo do que a agência consegue construir.

---

## 4. Escopo — Funcionalidades

### 4.1 Must-have (MVP)

| Funcionalidade | Descrição | Prioridade |
|---|---|---|
| Acesso à câmera | Permissão nativa via browser (getUserMedia) para câmera frontal e traseira. | P0 |
| Captura de foto | Botão de tirar foto com preview imediato. | P0 |
| Retirar foto / refazer | Opção de descartar e tirar nova foto antes de finalizar. | P0 |
| Layout de figurinha Panini | Template clássico: moldura colorida, faixa de nome, brasão/selo, proporção de card de álbum. | P0 |
| Inputs de nome e posição | Campos de texto para nome do colaborador e cargo/função. | P0 |
| Customização do card | Cores da moldura, escudo/badge, número e elementos visuais editáveis. | P0 |
| Login simples | Autenticação via e-mail icons4u (ou Google Workspace). | P0 |
| Galeria interna | Área onde todas as figurinhas da agência aparecem, com filtro por pessoa ou data. | P0 |

### 4.2 Nice-to-have (pós-MVP)

| Funcionalidade | Descrição | Prioridade |
|---|---|---|
| Compartilhamento social | Botões diretos para Instagram Stories e WhatsApp. | P1 |
| Download da figurinha | Exportar como PNG em alta resolução. | P1 |
| Reações na galeria | Curtir ou comentar figurinhas dos colegas. | P2 |
| Pacotinho surpresa | Animação de "abrir pacote" ao revelar a figurinha finalizada. | P2 |
| Export print-ready | Versão preparada para impressão física em adesivo. | P2 |

### 4.3 Fora de escopo (v1)
- Múltiplos idiomas (apenas PT-BR no lançamento).
- Acesso externo de clientes — produto é exclusivo da agência.
- Marketplace ou troca de figurinhas entre usuários.
- Versão desktop otimizada — foco total em mobile.

---

## 5. Fluxo do usuário

1. **Login** — usuário acessa o app e faz login com e-mail icons4u.
2. **Tela inicial** — vê galeria da agência + CTA "Criar minha figurinha".
3. **Permissão de câmera** — app solicita acesso à câmera.
4. **Captura** — usuário tira foto, pode refazer quantas vezes quiser.
5. **Preenchimento** — insere nome, cargo, escolhe cores, badge, número.
6. **Preview final** — visualiza a figurinha montada no estilo Panini.
7. **Confirmação** — salva na galeria coletiva.
8. **Compartilhar** *(nice-to-have)* — baixa ou compartilha nas redes.

---

## 6. Requisitos técnicos

### 6.1 Plataforma
- **Web-based**: aplicação web responsiva (PWA opcional).
- **Mobile-first**: design priorizando telas de celular (iOS Safari + Android Chrome).
- **Câmera**: acesso via API getUserMedia (HTTPS obrigatório).

### 6.2 Stack sugerida
- **Front-end**: Next.js 14+ (App Router) com TypeScript.
- **UI**: Tailwind CSS + shadcn/ui.
- **Renderização do card**: Canvas API ou Konva.js.
- **Back-end**: Supabase (auth + storage + database).
- **Autenticação**: e-mail corporativo icons4u (magic link ou Google SSO).
- **Armazenamento**: Supabase Storage para imagens finais.

### 6.3 Requisitos não-funcionais
- **Performance**: geração da figurinha em até 3s; galeria carrega em até 2s com lazy-load.
- **Segurança**: acesso restrito a e-mails do domínio icons4u.
- **Privacidade**: consentimento explícito de uso de imagem no primeiro login (LGPD).

---

## 7. Design e identidade visual

- **Referência visual**: estilo clássico Panini Copa do Mundo — moldura colorida, faixa de nome em destaque, espaço para brasão/logo, proporção e tipografia inspiradas no álbum tradicional.
- **Identidade**: paleta combina estética Panini clássica com elementos sutis da marca icons4u.
- **Detalhes**: cada card deve parecer uma figurinha "de verdade" — texturas, sombra, brilho holográfico opcional para cards especiais.
- **Elementos customizáveis**: nome, cargo, escudo/badge, número da camisa, cor de fundo.

---

## 8. Roadmap e abordagem de build

Abordagem: **MVP incremental**, aproveitando ferramentas já dominadas pela equipe.

| Fase | Duração | Entregáveis |
|---|---|---|
| Fase 0 — Descoberta | 1 semana | Moodboard Panini, wireframes no Figma, template do card definido. |
| Fase 1 — Protótipo visual | 1–2 semanas | Figma Make ou v0 validando UX e estética do card. |
| Fase 2 — MVP funcional | 3–4 semanas | Next.js + Supabase: login, câmera, geração de card, galeria. |
| Fase 3 — Lançamento interno | 1 semana | Deploy, onboarding da agência, coleta de feedback. |
| Fase 4 — Iteração | Contínuo | Compartilhamento social, reações, animações, pacotinho surpresa. |

**Tempo total estimado até lançamento interno: 6 a 8 semanas.**

---

## 9. Riscos e considerações

| Risco | Mitigação |
|---|---|
| Permissão de câmera negada no iOS Safari | Fallback para upload de foto da galeria. |
| Imagens pesadas lentas na galeria | Compressão no upload + thumbnails + lazy loading. |
| Baixa adoção após novidade inicial | Campanhas internas (onboarding, eventos, datas comemorativas). |
| Questões de imagem/LGPD | Termo de consentimento no primeiro login + opção de excluir figurinha. |
| Direitos autorais da estética Panini | Inspiração no estilo genérico de álbum, sem usar logo ou nomenclatura oficial. |

---

## 10. Questões em aberto

- Como tratar colaboradores que saíram da agência — figurinha fica ou é arquivada?
- Haverá "edições especiais" (aniversário da icons4u, cards comemorativos)?
- O álbum é feed único ou organizado por "times" (Design, Inovação, Tecnologia)?
- Quem é o owner técnico do projeto após o lançamento?

---

*— Fim do documento —*
