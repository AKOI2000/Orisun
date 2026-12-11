# Orisun

> A place where I write what I think.

Orisun is my personal corner of the internet—a collection of thoughts, reflections, lessons, questions, and ideas as they come.

Some posts are about software, building products, and technology. Others are about life, creativity, observations, or advice worth sharing. There isn't a strict theme here—just things I think are worth writing down.

**Live:** https://orisunn.vercel.app

## What you'll find

- Personal reflections
- Essays and opinions
- Lessons I've learned
- Notes on software and technology
- Advice and observations
- Thoughts in progress

## Why "Orisun"?

**Orisun** is a Yoruba word meaning **origin**, **source**, or **beginning**.

The name reflects what this site is—a place where ideas begin, evolve, and are documented.

## Tech Stack

- **Framework:** Next.js
- **Styling:** SCSS (sources in `styles/`, compiled to `app/index.css`)
- **Database:** PostgreSQL via Prisma
- **Media:** Cloudinary
- **Animations:** Framer Motion
- **UI & Interaction:** dnd-kit
- **Language:** Javascript

## Running locally

```bash
git clone https://github.com/AKOI2000/orisun.git

cd orisun
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To work on styles, run `npm run sass-dev` alongside `npm run dev`.

## Environment variables

Create a `.env` file with:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled Postgres connection used by the app |
| `DIRECT_URL` | Direct (non-pooled) connection used for migrations |
| `SESSION_SECRET` | Long random string used to sign admin sessions |
| `ADMIN_USERNAME` | Admin login username |
| `ADMIN_PASSWORD` | Admin login password |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account for uploads |
| `CLOUDINARY_API_KEY` | |
| `CLOUDINARY_API_SECRET` | |

Admin login is disabled unless `SESSION_SECRET`, `ADMIN_USERNAME` and `ADMIN_PASSWORD` are all set. Changing any of them signs out every existing session.

## License

MIT