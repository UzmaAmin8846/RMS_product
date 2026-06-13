# RMS REST API Reference

Base URL: `http://localhost:5000/api` (dev) · `https://<render-url>/api` (prod)

### Response envelope
Success:
```json
{ "success": true, "data": { ... }, "meta": { ...pagination } }
```
Error:
```json
{ "success": false, "error": { "message": "…", "details": [{ "field": "email", "message": "…" }] } }
```

### Auth
Send the JWT as a Bearer token:
```
Authorization: Bearer <token>
```
Roles: `user` (default), `admin`. Admin-only routes require an admin token.

---

## Health
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/health` | — | Service status |

## Auth
| Method | Path | Auth | Body |
|--------|------|------|------|
| POST | `/auth/register` | — | `{ name, email, password }` → `{ token, user }` |
| POST | `/auth/login` | — | `{ email, password }` → `{ token, user }` |
| GET | `/auth/me` | user | → `{ user }` |

## Blogs
| Method | Path | Auth | Notes |
|--------|------|------|-------|
| GET | `/blogs` | — | List **published**. Query: `page, limit, search, category, tag` |
| GET | `/blogs/categories` | — | Distinct published categories |
| GET | `/blogs/:slug` | — | Single post (increments `views`) |
| GET | `/blogs/admin/all` | admin | List all (any status). Query: `page, limit, search, status` |
| GET | `/blogs/admin/:id` | admin | Single by id |
| POST | `/blogs` | admin | `{ title, excerpt, content, category?, tags?, coverImage?, status? }` |
| PUT | `/blogs/:id` | admin | Partial update |
| DELETE | `/blogs/:id` | admin | Delete |

## Downloads
| Method | Path | Auth | Notes |
|--------|------|------|-------|
| GET | `/downloads` | — | List **published**. Query: `page, limit, category, search` |
| GET | `/downloads/:id/file` | — | Increments `downloadCount`, redirects to file |
| GET | `/downloads/admin/all` | admin | List all |
| POST | `/downloads` | admin | **multipart/form-data** — field `file` + `title, description?, category?, isPublished?` |
| PUT | `/downloads/:id` | admin | **multipart/form-data** — optional new `file` + fields |
| DELETE | `/downloads/:id` | admin | Delete (removes the stored file) |

## Contacts
| Method | Path | Auth | Notes |
|--------|------|------|-------|
| POST | `/contacts` | — | `{ name, email, phone?, company?, subject, message, type }` (rate-limited) |
| GET | `/contacts/admin/all` | admin | Query: `page, limit, status, type, search` |
| GET | `/contacts/admin/:id` | admin | Single |
| PATCH | `/contacts/admin/:id` | admin | `{ status: "new" \| "read" \| "archived" }` |
| DELETE | `/contacts/admin/:id` | admin | Delete |

## Admin
| Method | Path | Auth | Notes |
|--------|------|------|-------|
| GET | `/admin/analytics` | admin | Totals, contact trend (30d), top blogs/downloads |
| GET | `/admin/audit-logs` | admin | Query: `page, limit` |
| GET | `/admin/users` | admin | Query: `page, limit, role, search` |
| PATCH | `/admin/users/:id` | admin | `{ role?, isActive? }` (cannot modify self) |
| DELETE | `/admin/users/:id` | admin | Delete (cannot delete self) |

---

## Data models (summary)

**User** — `name, email, password(hashed), role, isActive, lastLoginAt, timestamps`
**Blog** — `title, slug, excerpt, content, coverImage?, tags[], category, status, author, readingMinutes, views, publishedAt, timestamps`
**Download** — `title, description, category, fileUrl, fileName, fileSize, mimeType, isPublished, downloadCount, uploadedBy, timestamps`
**Contact** — `name, email, phone?, company?, subject, message, type, status, ipAddress?, timestamps`
**AuditLog** — `actor, actorEmail, action, entity, entityId?, metadata?, ipAddress?, createdAt`

---

## Example requests

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@rms.local","password":"Admin@12345"}'

# List published blogs (page 2)
curl 'http://localhost:5000/api/blogs?page=2&limit=9'

# Create a blog (admin)
curl -X POST http://localhost:5000/api/blogs \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"title":"Hello RMS","excerpt":"Short summary here","content":"## Heading\nBody text...","status":"published"}'

# Upload a download (admin)
curl -X POST http://localhost:5000/api/downloads \
  -H "Authorization: Bearer $TOKEN" \
  -F file=@brochure.pdf -F title="RMS Brochure" -F category=Brochure

# Submit a contact message
curl -X POST http://localhost:5000/api/contacts \
  -H 'Content-Type: application/json' \
  -d '{"name":"Jane","email":"jane@example.com","subject":"Demo","message":"Please show me RMS","type":"demo"}'
```
