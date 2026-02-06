# WordPress Headless - Progetto Completo

## Stato del Progetto: PRONTO

Il frontend Next.js è già stato creato e configurato. Devi solo installare le dipendenze e avviare.

---

## Quick Start (Per Continuare Domani)

```bash
# 1. Avvia WordPress con Docker
cd ~/Documenti/progetti/wordpress-headless-example/backend
docker-compose up -d

# 2. Aspetta ~30 secondi, poi vai su http://localhost:8080
#    Completa l'installazione WordPress (scegli lingua, crea utente admin)

# 3. In un altro terminale, avvia il frontend
cd ~/Documenti/progetti/wordpress-headless-example/frontend
npm install
npm run dev

# 4. Apri http://localhost:3000 nel browser
```

**URL importanti:**
- Frontend: http://localhost:3000
- WordPress Admin: http://localhost:8080/wp-admin
- API REST: http://localhost:8080/wp-json/wp/v2/posts

---

## Cos'è WordPress Headless?

WordPress Headless utilizza WordPress solo come **backend** (gestione contenuti) mentre il **frontend** è costruito separatamente con Next.js.

```
┌──────────────────┐         ┌─────────────────────┐
│    WORDPRESS     │   API   │   FRONTEND APP      │
│    (Backend)     │  JSON   │   (Next.js/React)   │
│                  │ ──────► │                     │
│  localhost:8080  │         │   localhost:3000    │
└──────────────────┘         └─────────────────────┘
```

---

## Struttura Completa del Progetto

```
wordpress-headless-example/
├── backend/
│   └── docker-compose.yml          # WordPress + MySQL con Docker
│
├── frontend/
│   ├── public/                     # File statici
│   ├── src/
│   │   ├── app/
│   │   │   ├── blog/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx    # Pagina singolo articolo
│   │   │   │   └── page.tsx        # Pagina lista blog
│   │   │   ├── globals.css         # Stili globali + stili WordPress
│   │   │   ├── layout.tsx          # Layout principale
│   │   │   ├── not-found.tsx       # Pagina 404
│   │   │   └── page.tsx            # Homepage
│   │   ├── components/
│   │   │   ├── Footer.tsx          # Footer del sito
│   │   │   ├── Header.tsx          # Navigazione
│   │   │   └── PostCard.tsx        # Card per articoli
│   │   └── lib/
│   │       └── wordpress.ts        # Funzioni API WordPress
│   ├── .env.local                  # Variabili ambiente
│   ├── .env.example                # Template variabili
│   ├── .gitignore
│   ├── next.config.js              # Config Next.js
│   ├── next-env.d.ts               # Tipi TypeScript
│   ├── package.json                # Dipendenze
│   ├── postcss.config.js           # Config PostCSS
│   ├── tailwind.config.ts          # Config Tailwind CSS
│   └── tsconfig.json               # Config TypeScript
│
└── README.md                       # Questo file
```

---

## Funzionalità Incluse

| Funzionalità | File | Descrizione |
|--------------|------|-------------|
| Homepage | `src/app/page.tsx` | Hero, features, ultimi articoli |
| Lista Blog | `src/app/blog/page.tsx` | Griglia articoli + sidebar categorie |
| Articolo | `src/app/blog/[slug]/page.tsx` | Contenuto + SEO + condivisione |
| API Client | `src/lib/wordpress.ts` | Tutte le funzioni per chiamare WordPress |
| Header | `src/components/Header.tsx` | Navigazione responsive |
| Footer | `src/components/Footer.tsx` | Links e info |
| Card | `src/components/PostCard.tsx` | Card articolo riutilizzabile |
| 404 | `src/app/not-found.tsx` | Pagina errore |
| Stili WP | `src/app/globals.css` | Formattazione contenuti WordPress |

---

## Comandi Utili

### Backend (WordPress)

```bash
# Avvia WordPress
cd backend && docker-compose up -d

# Ferma WordPress
cd backend && docker-compose down

# Vedi log
cd backend && docker-compose logs -f

# Riavvia tutto
cd backend && docker-compose restart

# Elimina tutto (dati inclusi)
cd backend && docker-compose down -v
```

### Frontend (Next.js)

```bash
# Installa dipendenze (solo prima volta)
cd frontend && npm install

# Avvia in sviluppo
cd frontend && npm run dev

# Build produzione
cd frontend && npm run build

# Avvia produzione
cd frontend && npm start

# Lint codice
cd frontend && npm run lint
```

---

## Configurazione WordPress (Dopo Installazione)

### 1. Abilita CORS (Obbligatorio per sviluppo locale)

Vai in **Aspetto → Editor del tema** (o modifica via FTP) e aggiungi in `functions.php`:

```php
// Abilita CORS per le API REST
add_action('rest_api_init', function() {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function($value) {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization');
        return $value;
    });
});
```

### 2. Crea Contenuti di Test

1. Vai su http://localhost:8080/wp-admin
2. **Articoli → Aggiungi nuovo** - Crea alcuni articoli
3. **Media → Aggiungi nuovo** - Carica immagini
4. Imposta immagini in evidenza sugli articoli

### 3. Plugin Consigliati (Opzionali)

- **ACF (Advanced Custom Fields)** - Campi personalizzati
- **ACF to REST API** - Espone ACF via API
- **WPGraphQL** - API GraphQL alternativa
- **Yoast SEO** - SEO (i dati sono esposti via API)

---

## Testare le API

```bash
# Lista articoli
curl http://localhost:8080/wp-json/wp/v2/posts

# Articoli con dati embedded (immagini, autore)
curl "http://localhost:8080/wp-json/wp/v2/posts?_embed"

# Singolo articolo per slug
curl "http://localhost:8080/wp-json/wp/v2/posts?slug=hello-world"

# Lista categorie
curl http://localhost:8080/wp-json/wp/v2/categories

# Lista pagine
curl http://localhost:8080/wp-json/wp/v2/pages

# Ricerca
curl "http://localhost:8080/wp-json/wp/v2/posts?search=parola"
```

---

## Endpoint API Disponibili

| Endpoint | Descrizione |
|----------|-------------|
| `/wp-json/wp/v2/posts` | Articoli |
| `/wp-json/wp/v2/pages` | Pagine |
| `/wp-json/wp/v2/categories` | Categorie |
| `/wp-json/wp/v2/tags` | Tag |
| `/wp-json/wp/v2/media` | Media/Immagini |
| `/wp-json/wp/v2/users` | Utenti |
| `/wp-json/wp/v2/comments` | Commenti |

### Parametri Query

```
?per_page=10        # Numero risultati (default 10, max 100)
?page=2             # Paginazione
?search=keyword     # Ricerca
?categories=1,2     # Filtra per categorie
?tags=5,6           # Filtra per tag
?author=1           # Filtra per autore
?orderby=date       # Ordinamento (date, title, id)
?order=desc         # Direzione (asc, desc)
?_embed             # Include dati correlati (immagini, autore, termini)
?_fields=id,title   # Limita campi restituiti
```

---

## Personalizzazione

### Cambiare Colori

Modifica `frontend/tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#3b82f6',  // Cambia questo
    600: '#2563eb',
    700: '#1d4ed8',
  },
},
```

### Cambiare URL WordPress

Modifica `frontend/.env.local`:

```env
NEXT_PUBLIC_WP_API_URL=https://tuosito.com/wp-json/wp/v2
```

### Aggiungere Nuove Pagine

Crea file in `frontend/src/app/`:
- `about/page.tsx` → /about
- `contatti/page.tsx` → /contatti
- `servizi/page.tsx` → /servizi

---

## Deploy in Produzione

### Backend WordPress
- **Hosting**: SiteGround, Aruba, Bluehost
- **Managed**: Kinsta, WP Engine
- **VPS**: DigitalOcean, Hetzner, Linode

### Frontend Next.js
- **Vercel** (consigliato, gratuito per progetti personali)
- **Netlify**
- **Cloudflare Pages**

### Checklist Deploy

1. [ ] WordPress installato su hosting con HTTPS
2. [ ] CORS configurato per dominio frontend
3. [ ] `.env.local` aggiornato con URL produzione
4. [ ] `next.config.js` aggiornato con dominio immagini
5. [ ] Build testata: `npm run build`
6. [ ] Deploy su Vercel/Netlify

---

## Problemi Comuni

### "WordPress non raggiungibile"

```bash
# Verifica che Docker sia in esecuzione
docker ps

# Riavvia i container
cd backend && docker-compose restart
```

### "CORS error" nel browser

Aggiungi il codice CORS in `functions.php` di WordPress (vedi sopra).

### "Nessun articolo trovato"

1. Vai su http://localhost:8080/wp-admin
2. Crea almeno un articolo pubblicato
3. Ricarica il frontend

### Immagini non visibili

Verifica `next.config.js` - il dominio deve essere nella lista `remotePatterns`.

---

## Prossimi Passi Suggeriti

1. [ ] Creare contenuti di test in WordPress
2. [ ] Personalizzare colori e logo
3. [ ] Aggiungere pagina "Chi siamo"
4. [ ] Aggiungere form contatti
5. [ ] Configurare SEO con metadata
6. [ ] Testare su mobile
7. [ ] Deploy su Vercel

---

## Risorse Utili

- [WordPress REST API](https://developer.wordpress.org/rest-api/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [WPGraphQL](https://www.wpgraphql.com/)
- [Vercel Deploy](https://vercel.com/docs)

---

## Credenziali Default Docker

- **WordPress**: configurate durante installazione
- **MySQL**:
  - Database: `wordpress`
  - User: `wordpress`
  - Password: `wordpress`
  - Root Password: `rootpassword`

---

*Progetto creato il 27/01/2026*
