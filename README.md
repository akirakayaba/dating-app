# SyncUP

A matchmaking app for people in IT. Profiles, skills and preferences feed a scoring procedure in the database. This was a team project.

## Features

- Account creation and login (bcrypt, JWT)
- Profile and skill setup
- Swipe feed and mutual matches
- Match scoring in SQL stored procedures, scheduled nightly
- Contact sharing and ratings

## Tech stack

React Native (Expo Router), Node.js, Express 5, MySQL, node-cron

## Getting started

Create the tables and procedures from `database/`, set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` and `JWT_SECRET` in `backend/.env`, then:

```bash
git clone https://github.com/akirakayaba/dating-app.git
cd dating-app
cd backend
npm install
npm run dev
```

In a second terminal:

```bash
cd frontend
npm install
npx expo start
```
