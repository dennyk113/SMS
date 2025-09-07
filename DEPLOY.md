
# Deploy Instructions (Quick)

## 1) Create GitHub repo
- `git init`
- Commit all files and push to GitHub.

## 2) Frontend -> Vercel
- Import project, select `frontend` folder.
- Set build command: `npm run build`
- Set output dir: `dist`
- Add environment variables if needed (e.g. REACT_APP_API_URL).

## 3) Backend -> Railway
- Import `backend` folder; Railway will detect Node.
- Add Postgres plugin and set `DATABASE_URL`.
- Set environment variables from `.env.example`.

## 4) Local Docker (dev)
- `docker-compose up --build -d`
- Backend runs on http://localhost:4000

