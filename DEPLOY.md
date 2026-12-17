# Deploying HireFlow (free): Render + MongoDB Atlas + Brevo

| Part | Where | Cost |
|---|---|---|
| Database | MongoDB Atlas (already set up) | free |
| Backend (Express + Socket.io) | Render **Web Service** | free (sleeps after 15 min idle) |
| Frontend (React + Vite) | Render **Static Site** | free (never sleeps) |
| Emails (verification) | Brevo HTTPS API | free, 300 emails/day |

Render's free plan blocks SMTP ports, so Gmail/nodemailer cannot send email there.
`server/utils/sendEmail.js` uses Brevo when `BREVO_API_KEY` is set, and Gmail locally.

## 1. Brevo
1. Sign up at brevo.com (no card).
2. **Senders, domains & dedicated IPs → Senders → Add sender**: your Gmail; click the link Brevo emails you.
3. **SMTP & API → API keys → Generate a new API key**. Copy it (starts with `xkeysib-`).

## 2. MongoDB Atlas
**Network Access → Add IP Address → Allow access from anywhere (0.0.0.0/0)**, because Render has no fixed IP.

## 3. Backend: Render Web Service
New → Web Service → `hireflow-job-platform`
- Root Directory: `server` · Language: Node · Build: `npm install` · Start: `npm start`
- Region Singapore · Instance type Free
- Environment variables: `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`,
  `CLOUDINARY_API_SECRET`, `BREVO_API_KEY`, `EMAIL_FROM`, and `CLIENT_URL` (add it after step 4).

## 4. Frontend: Render Static Site
New → Static Site → `hireflow-job-platform`
- Root Directory: `client` · Build: `npm install && npm run build` · Publish directory: `dist`
- Environment variable: `VITE_API_URL` = the backend URL from step 3 (no trailing slash)
- **Redirects/Rewrites**: Source `/*` → Destination `/index.html` → Action **Rewrite**
  (so page refreshes and email verification links work with React Router)

## 5. Connect them
Set `CLIENT_URL` on the backend to the frontend URL from step 4 and save (it redeploys).

## Local development (unchanged)
`server`: `npm install` then `npm run dev` · `client`: `npm install` then `npm run dev`.
No `VITE_API_URL`/`CLIENT_URL` needed locally; they default to localhost.
