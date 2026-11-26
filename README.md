# LearnHub — E-Learning Frontend

React + Vite frontend for the free Course Management platform (Udemy-inspired UI).

## Stack

- React 19 + Vite
- React Router DOM
- Axios (`withCredentials: true` for httpOnly JWT cookies)
- Tailwind CSS v4
- React Icons + React Toastify
- YouTube IFrame Player API (auto-complete on `ENDED`)

## Setup

```bash
cp .env.example .env
# VITE_API_URL=http://localhost:3000/api

npm install
npm run dev
```

Open http://localhost:5173

Backend must be running on port 3000 with CORS `CLIENT_URL=http://localhost:5173`.

## Roles

| Role | Routes |
|------|--------|
| Public | `/`, `/courses`, `/categories`, `/courses/:id` |
| Student | `/student/dashboard`, `/student/my-learning`, `/student/learn/:courseId` |
| Instructor | `/instructor/dashboard`, `/instructor/courses`, create/edit/lessons |
| Admin | `/admin/dashboard`, categories, users, courses |

## Auth notes

- JWT lives in an **httpOnly cookie** — never stored in localStorage.
- Axios is configured with `withCredentials: true`.
- Session restored via `GET /api/auth/me`.

## YouTube lesson completion

When the player reaches `YT.PlayerState.ENDED`, the app calls `PATCH /api/lessons/:id/complete`.  
The backend validates enrollment and lesson order. The browser event can be forged; it is not cryptographic proof of watch time.

## Suggested demo content (3 playlists / courses)

Use these free YouTube courses when seeding data as an instructor:

### 1) HTML & CSS Full Course (Bro Code)
- Playlist concept: HTML & CSS Full Course  
- Main video: `https://www.youtube.com/watch?v=HGTJBPNC-Gw`  
- Image: any Unsplash web-dev image URL

### 2) JavaScript Full Course (Bro Code)
- Main video: `https://www.youtube.com/watch?v=lfmg-EJ8gm4`

### 3) React Full Course (Bro Code)
- Main video: `https://www.youtube.com/watch?v=CgkZ7MvWUAA`

**freeCodeCamp multi-lesson alternative:**

| Lesson | URL |
|--------|-----|
| HTML Tutorial | https://www.youtube.com/watch?v=916GWv2Qs08 |
| CSS Full Course | https://www.youtube.com/watch?v=OXGznpKZ_sA |
| JavaScript Full Course | https://www.youtube.com/watch?v=jS4aFq5-91M |
| React Beginners | https://www.youtube.com/watch?v=x4rFhThSX04 |
| Git & GitHub | https://www.youtube.com/watch?v=RGOj5yH7evk |

### Seed flow (manual)

1. Register a user, then in MongoDB set `role: "admin"` (and optionally another as `instructor`).
2. Admin → create categories (e.g. Web Development, JavaScript, React).
3. Instructor → create 3 courses with image URLs + category.
4. Instructor → add lessons with the YouTube URLs above (order 1, 2, 3…).
5. Instructor → Publish each course (requires at least one lesson).
6. Student → enroll → watch → auto-complete on video end.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview build
