# Swathi G. — Full-Stack 3D Orbiting Portfolio

Complete Vercel-ready full-stack portfolio featuring:
- **3D Orbiting Project Carousel** (`public/index.html`) with Executive FinTech dark theme, interactive particle canvas, profile photo, credentials & certificates gallery, and WhatsApp integration.
- **Admin Portal** (`public/admin.html` at `/admin`) protected by **Google Authentication** (`google-auth-library` + JWT) where you can edit:
  - Profile photo, name, tagline, sub-headline, motto
  - Contact links & **WhatsApp** number
  - **Credentials & Certificates** (upload photos + descriptions)
  - All **3D Orbiting Carousel cards**
- **MongoDB Backend** via Mongoose (`lib/db.js`, `lib/models.js`) and Vercel Serverless Functions (`api/`).

## Deployment Steps (Vercel + MongoDB + Google Auth)

1. **Create a MongoDB Atlas database** and copy your connection string (`MONGODB_URI`).
2. **Create a Google OAuth 2.0 Client ID** in Google Cloud Console:
   - Add your Vercel domain (e.g., `https://your-project.vercel.app`) to **Authorized JavaScript origins**.
   - Copy the Client ID (`GOOGLE_CLIENT_ID`).
3. **Push this project to GitHub** and import it into **Vercel**.
4. **Add Environment Variables in Vercel** (matching `.env.example`):
   - `MONGODB_URI`
   - `GOOGLE_CLIENT_ID`
   - `ADMIN_EMAIL` (e.g. `swathi.g1788@gmail.com`)
   - `JWT_SECRET` (any long random string)
5. **Deploy!** Visit `/` for your live portfolio and `/admin` to sign in with Google and edit everything.
