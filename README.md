# Chat Application

A modern, real-time chat application built with Next.js and Spring Boot.

## Screenshots

### Landing Page
![Landing Page](https://github.com/user-attachments/assets/7622f22e-468e-4e59-90c7-13b8372b2301)

### Login
![Login](https://github.com/user-attachments/assets/15ac9a80-4821-4b45-b15a-f7f80d19a65c)

### Register
![Register](https://github.com/user-attachments/assets/04be79a9-d54a-4bc7-8113-dd425a05b4bd)

### Chat Dashboard
![Chat Dashboard](https://github.com/user-attachments/assets/43ec01c0-4265-41f1-a173-8dc436dada87)

### Add Friends
![Add Friends](https://github.com/user-attachments/assets/e88611e0-a5e6-48fe-a671-f4595f45164f)

### User Profile
![User Profile](https://github.com/user-attachments/assets/640ea92d-ce52-46e0-b11e-c0aeae360aa3)

---

## Tech Stack

### Frontend
- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **shadcn/ui v4** (Radix UI primitives)
- **Lucide Icons**
- **TypeScript**

### Backend
- **Java / Spring Boot**
- **Gradle**
- **Docker**

## Features

- User registration and login with JWT authentication
- Route protection via Next.js middleware
- Real-time chat interface
- Conversation list with search
- Friend request system (search by email, send/accept/decline)
- User profile management
- Responsive sidebar layout
- Dark mode support

## Getting Started

### Prerequisites
- Node.js 18+
- Java 17+
- Docker (optional)

### Frontend

```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

### Backend

```bash
cd server
./gradlew bootRun
```

The API will be available at `http://localhost:8080`.

### Environment Variables

Create a `.env.local` file in the `client/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## Project Structure

```
Chat-Application/
├── client/                     # Next.js frontend
│   ├── app/
│   │   ├── page.tsx            # Landing page
│   │   ├── layout.tsx          # Root layout
│   │   ├── globals.css         # Global styles & theme
│   │   ├── login/              # Login page
│   │   ├── register/           # Register page
│   │   └── dashboard/
│   │       ├── layout.tsx      # Dashboard layout (sidebar)
│   │       ├── page.tsx        # Chat interface
│   │       ├── profile/        # User profile
│   │       └── friends/        # Add friends
│   ├── components/
│   │   ├── app-sidebar.tsx     # Chat sidebar
│   │   ├── chat-message.tsx    # Message bubble
│   │   ├── chat-input.tsx      # Message input
│   │   ├── login-form.tsx      # Login form
│   │   ├── register-form.tsx   # Register form
│   │   ├── user-profile.tsx    # Profile settings
│   │   └── ui/                 # shadcn components
│   ├── lib/
│   │   ├── api.ts              # API client & endpoints
│   │   ├── auth.ts             # Token management
│   │   └── utils.ts            # Utilities
│   └── middleware.ts           # Route protection
├── server/                     # Spring Boot backend
└── docker/
    └── docker-compose.yaml
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/profile` | Update user profile |
| GET | `/api/friends/search` | Search users by email |
| POST | `/api/friends/request` | Send a friend request |
| POST | `/api/friends/accept` | Accept a friend request |
| POST | `/api/friends/reject` | Decline a friend request |

### Swagger UI
<img src="https://github.com/user-attachments/assets/685d940a-f3c6-45ed-a18c-f4197915ed7c" alt="Swagger UI" width="100%" />

## License

This project is licensed under the [MIT License](LICENSE).