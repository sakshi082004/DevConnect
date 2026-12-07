# REST API
Base `/api`. JSON response envelope: `{ "success": true, "data": {}, "message": "OK" }`; errors use false and null. All routes except health and authentication require the HTTP-only token cookie. Mutations require configured frontend Origin. Avatar accepts multipart field `image`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | Health |
| POST | /register, /login | Email authentication (name for registration, email, password) |
| POST | /logout | Clear session |
| GET | /github, /github/callback | GitHub OAuth |
| GET/PATCH | /me | Read/update name, bio, location |
| GET | /users?q=&skill=&location=&page=1 | Paginated discovery |
| GET | /users/:id | Developer profile |
| GET | /users/:id/mutual | Mutual connection count |
| POST | /avatar | Image upload |
| POST | /skills | Add name |
| DELETE | /skills/:id | Remove own skill |
| POST | /skills/:id/endorse | Endorse connected user |
| POST | /projects | Create title, description, stack, liveUrl, repoUrl |
| PATCH/DELETE | /projects/:id | Update/delete own project |
| GET/POST | /posts | List/create Markdown post (title, body) |
| GET/PATCH/DELETE | /posts/:id | Read/update/delete post (owner for writes) |
| GET/POST | /connections | List/request (userId) |
| PATCH | /connections/:id | Accept/reject (status) |
| DELETE | /connections/:id | Remove/cancel |
| GET | /notifications | Recent alerts |
| POST | /notifications/read | Mark read |

Socket.IO event `notification`: persisted notification object, delivered to authenticated user's room.
