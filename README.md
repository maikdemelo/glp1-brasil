# GLP-1 Brasil 🇧🇷

**Seu companheiro diário gratuito para tratamento com Ozempic, Wegovy e Mounjaro.**

PWA (Progressive Web App) — instala no celular, funciona 100% offline, seus dados ficam no seu dispositivo (IndexedDB), sem cadastro, sem servidor, LGPD by design.

---

## ✨ Funcionalidades (8 ferramentas integradas)

| Ferramenta | O que resolve |
|------------|---------------|
| **🚨 SOS Enjoo** | Alívio imediato: receitas brasileiras por nível de náusea (leve → crítico) + kit emergência + quando ir ao PS |
| **🥩 Calculadora de Proteína** | Meta personalizada (consenso 2024: 1,2–1,6g/kg peso ajustado) + cardápio com alimentos brasileiros (ovo, frango, feijão, whey) |
| **📅 Calendário de Doses** | Esquemas oficiais (Ozempic/Wegovy/Mounjaro), checklist para subir dose, alertas visuais |
| **💉 Mapa de Injeção** | Silhueta corporal toque-para-registrar, rotação E/D com aviso < 14 dias, histórico visual |
| **📓 Diário Rápido (30s)** | Peso, apetite, sintomas (multi-select), proteína, notas livres → alimenta o relatório médico |
| **📊 Relatório para Médico (PDF)** | Gráficos peso/IMC, % aderência, top sintomas, proteína, dúvidas — gera em 1 toque, leva na consulta |
| **💰 Preços & Acesso** | Preços de referência atualizados, seus preços reais salvos, programas oficiais (NovoDia, Lilly Melhor), opções legais (SUS, judicialização, genéricos futuros) |
| **🔄 Guia de Transição** | Desmame gradual baseado em evidência (tempo de uso, dose atual, motivo), pilares de manutenção vitalícia |

---

## 🚀 Como rodar localmente

```bash
# 1. Entre na pasta
cd glp1-brasil

# 2. Sirva com qualquer server estático (precisa HTTPS para PWA instalar)
# Opção A: Python
python -m http.server 8000

# Opção B: Node (serve)
npx serve .

# Opção C: VS Code Live Server (clique direito no index.html > Open with Live Server)
```

Acesse `http://localhost:8000` no celular (mesma rede) ou no desktop.

> **Importante:** Para instalar como app (PWA), precisa servir via **HTTPS** ou `localhost`. `file://` não permite Service Worker.

---

## 📱 Instalar no celular (PWA)

1. Abra no Chrome (Android) ou Safari (iOS)
2. Menu ⋮ / Compartilhar → **"Instalar app"** / **"Adicionar à Tela de Início"**
3. Ícone aparece na tela inicial, abre em tela cheia, **funciona offline**

---

## 🌐 Deploy grátis (HTTPS automático)

### GitHub Pages
```bash
git init
git add .
git commit -m "GLP-1 Brasil v1"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/glp1-brasil.git
git push -u origin main
```
→ Settings > Pages > Deploy from branch: `main` / `/ (root)` → `https://seu-usuario.github.io/glp1-brasil/`

### Cloudflare Pages (recomendado - mais rápido no BR)
1. Conecte repo no [Cloudflare Pages](https://pages.cloudflare.com)
2. Build command: (vazio) • Output directory: `/` (root)
3. Deploy → `https://glp1-brasil.pages.dev` (CDN global, HTTPS, headers corretos)

### Netlify
Arraste a pasta `glp1-brasil` no [app.netlify.com/drop](https://app.netlify.com/drop) → URL instantânea.

---

## 🔧 Gerar ícones PNG (necessário para PWA)

O `manifest.json` referencia PNGs em `/icons/`. O repo vem com `icon.svg` (vetor).

**Opção 1 — Abra `generate-icons.html` no navegador:**
1. `cd glp1-brasil && python -m http.server 8000`
2. Acesse `http://localhost:8000/generate-icons.html`
3. Clique "Gerar todos os ícones" → "Baixar todos"
4. Mova os `.png` para pasta `icons/`

**Opção 2 — Ferramentas online:**
- [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator) — upa o `icon.svg`, baixa zip
- [Maskable.app](https://maskable.app/editor) — ajusta safe area

**Opção 3 — CLI (Node):**
```bash
npx pwa-asset-generator icons/icon.svg icons/ --manifest manifest.json
```

Tamanhos necessários: **72, 96, 128, 144, 152, 192, 384, 512** (todos maskable).

---

## 🏗️ Estrutura do projeto

```
glp1-brasil/
├── index.html          # App completo (HTML + CSS + JS vanilla)
├── manifest.json       # PWA manifest
├── sw.js               # Service Worker (offline, notificações, background sync)
├── icons/
│   ├── icon.svg        # Fonte vetorial
│   └── icon-*.png      # Gerados (adicione após build)
├── generate-icons.html # Ferramenta para gerar PNGs do SVG
└── README.md
```

---

## 💾 Dados & Privacidade

- **IndexedDB** no navegador (`glp1brasil` database)
- Stores: `config`, `doses`, `injecoes`, `diario`, `precos`, `transicao`
- **Zero rede** — nada sai do seu dispositivo
- **Backup manual:** Configurações > "Backup automático" → baixa JSON na pasta Downloads
- **Apagar tudo:** Configurações > "Apagar todos os dados" (irreversível)

---

## 🧪 Testado em

- Chrome 120+ (Android/Desktop)
- Safari 17+ (iOS/macOS)
- Edge 120+
- Firefox 121+
- PWA instalado: Android (Chrome), iOS (Safari > Adicionar à Tela)

---

## 📋 Roadmap / Ideias futuras

- [ ] Sincronização opcional (Supabase/Firebase) com criptografia client-side
- [ ] Notificações de dose via Service Worker Push API
- [ ] Importar/exportar CSV do diário
- [ ] Gráficos de peso interativos (Chart.js leve)
- [ ] Modo "cuidador" (compartilhar relatório via link temporário)
- [ ] Integração API farmácias (preço/estoque real) — quando houver APIs abertas
- [ ] Versão em Espanhol (Latam) e Inglês

---

## ⚠️ Disclaimer médico

> **Este app é uma ferramenta de apoio, NÃO substitui orientação médica.**
> Sempre consulte seu endocrinologista/nutricionista/educador físico antes de:
> - Alterar dose ou frequência
> - Iniciar/parar medicamento
> - Mudar dieta ou suplementação significativamente
> - Interpretar sintomas graves

Os esquemas de dose seguem bulas oficiais ANVISA (Ozempic, Wegovy, Mounjaro). Consenso de proteína baseado em *Obesity Pillars* 2024 / ADA/EASD. Transição baseada em literatura de desmame de GLP-1 (Wilding et al., STEP trials extensions).

---

## 🤝 Contribuindo

1. Fork → branch `feature/nome` → PR
2. Issues: bugs, sugestões, traduções, receitas brasileiras para SOS Enjoo
3. Código: vanilla JS, sem build step, sem dependências — fácil de revisar

---

## 📄 Licença

**MIT** — uso livre, comercial, modificação, distribuição. Atribuição bem-vinda mas não obrigatória.

> Feito com 💚 para a comunidade brasileira de pacientes GLP-1.
> Se ajudou você, compartilhe com quem precisa.