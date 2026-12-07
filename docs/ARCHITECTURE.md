# Architecture and flows
```mermaid
flowchart LR
 A[React SPA] -->|REST / cookie| B[Express API]
 A <-->|Socket.IO| B
 B --> C[Prisma ORM]
 C --> D[(PostgreSQL)]
 B --> E[GitHub OAuth]
 B --> F[Cloudinary]
```
## Database schema
```mermaid
erDiagram
 USER ||--o{ PROJECT : owns
 USER ||--o{ BLOGPOST : authors
 USER ||--o{ SKILL : has
 USER ||--o{ CONNECTION : sends
 USER ||--o{ CONNECTION : receives
 USER ||--o{ ENDORSEMENT : gives
 SKILL ||--o{ ENDORSEMENT : receives
 USER ||--o{ NOTIFICATION : receives
```
The Prisma schema is authoritative. Unique email, connection pair, user/skill name and giver/skill endorsement constraints prevent duplicates.
## User flow
```mermaid
flowchart TD
 A[Register or sign in] --> B[Edit profile]
 B --> C[Add skills and projects]
 C --> D[Discover developers]
 D --> E[Send connection request]
 E --> F{Accepted?}
 F -->|Yes| G[Endorse skill]
 F -->|No| D
 G --> H[Real-time notification]
 B --> I[Write Markdown post]
```
