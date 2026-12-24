# MH Insurance

Website, API and admin panel for MH Insurance, Scarborough, Ontario.

- `frontend/`: React 18, Vite, Tailwind, React Router 6. The public site and the admin panel at `/admin`.
- `backend/`: Express 5, MongoDB through Mongoose. Quote requests, bookings, articles, emails and admin login.

Text, photos and logos that still need real content are listed in [CONTENT-TODO.md](CONTENT-TODO.md).

## Run it locally

Needs Node 20.19 or newer and a MongoDB database, either local or on Atlas.

```bash
# Terminal 1
cd backend
npm install
cp .env.example .env     # fill in MONGODB_URI and JWT_SECRET
npm run seed             # creates the first admin and six starter articles
npm run dev              # http://localhost:5000/api

# Terminal 2
cd frontend
npm install
cp .env.example .env     # set VITE_API_URL=http://localhost:5000/api
npm run dev              # http://localhost:5173
```

The first admin comes from `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` (12 characters or more). Running the seed again never overwrites anything.

In development, `/dev/ui` shows the basic components and `/dev/motion` shows the animations. Neither is in the production build.

| Command | Where | What it does |
|---|---|---|
| `npm run lint` | both | Checks the code with ESLint |
| `npm test` | backend | Runs the API tests against a temporary MongoDB, downloaded on first run |
| `npm run build` | frontend | Production build into `dist/` |
| `npm run preview` | frontend | Serves that build |

To test with a MongoDB program already on the machine, set `MONGOMS_SYSTEM_BINARY` to its path.

## Environment variables

Never commit real values. The `.env` files are ignored by git.

**Backend**

| Name | Needed | Purpose |
|---|---|---|
| `NODE_ENV` | on a server | `production` turns on secure cookies. Vercel sets it. |
| `MONGODB_URI` | yes | Atlas connection string, including the database name |
| `JWT_SECRET` | yes | 32 characters or more. Create one with `openssl rand -hex 32`. |
| `CLIENT_URL` | yes | Address of the website, without a path. Separate several with commas. |
| `COOKIE_DOMAIN` | with a custom domain | Shared parent domain, such as `.example.ca` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | for email | Mail server login |
| `MAIL_FROM`, `MAIL_TO` | for email | Sender, and the inbox that receives new requests |
| `BLOB_READ_WRITE_TOKEN` | for image uploads | Vercel adds it when a Blob store is connected |
| `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | once | Read only by `npm run seed` |

**Frontend**

| Name | Needed | Purpose |
|---|---|---|
| `VITE_API_URL` | yes | Address of the API, ending in `/api` |
| `VITE_SITE_URL` | with a custom domain | Public address, used for canonical links and `sitemap.xml`. Vercel's production domain is used if it is empty. |

## Deploy on Vercel

The repository becomes two Vercel projects.

1. **Database.** Create a MongoDB Atlas cluster and a database user with read and write access to this database only. Vercel has no fixed outgoing addresses on its standard plans, so Network Access has to allow `0.0.0.0/0`. Use a long random password.
2. **API project.** Import the repository with the root directory `backend`. Add the backend variables, then deploy. `https://<api address>/api/health` should answer `{"ok":true}`.
3. **Website project.** Import the repository again with the root directory `frontend` and the Vite preset. Set `VITE_API_URL` to `https://<api address>/api`, then deploy.
4. **Connect them.** Set `CLIENT_URL` on the API project to the website address and redeploy the API.
5. **First admin.** On your own computer, put the Atlas `MONGODB_URI` and the `SEED_ADMIN_*` values in `backend/.env` and run `npm run seed`. Remove the password from the file afterwards.
6. **Image uploads (optional).** Connect a Vercel Blob store to the API project.

### Use one domain for both

Put the website on `www.example.ca` and the API on `api.example.ca`, then set `COOKIE_DOMAIN=.example.ca`. On two separate `vercel.app` addresses the admin login depends on a third-party cookie, which Safari and some other browsers block. The public site works either way.

## Good to know

- Articles published after a build appear on the site at once, but enter `sitemap.xml` at the next frontend deploy.
- Form limits (5 requests in 15 minutes per visitor) are counted in each server instance's memory, so on Vercel they slow abuse down but are not a hard limit.
- Times are stored in UTC and shown in Toronto time.

## Where to change things

| Path | Contents |
|---|---|
| `frontend/src/config/company.js` | Phones, address, hours, email. `backend/src/config/company.js` holds the copy used in emails. |
| `frontend/src/content/` | All text on the site |
| `frontend/tailwind.config.js` | Colours, type scale, spacing |
| `frontend/src/components/animations/` | Motion components, described in the README there |
| `backend/src/services/leadScore.js` | How requests are ranked high, medium or low |
| `backend/src/services/` | Email texts |

Office hours and the notice banner can also be changed in the admin panel under Settings.
