# 🎬 Movinama Frontend

A modern movie discovery and streaming platform frontend built with Next.js, React, and TypeScript.

## 📌 Overview

Movinama is a movie platform that allows users to explore movies, view movie details, manage their watchlists, and interact with the platform.

The frontend communicates with a separate Laravel RESTful API and uses a modular architecture to keep features organized and maintainable.

## 🚀 Features

### Homepage
- Dynamic homepage content.
- Featured movies.
- Latest movies.
- Most viewed movies.
- Dynamic homepage sliders.

### Movie Discovery
- Browse available movies.
- Movie cards and grid layouts.
- Movie details pages.
- Movie search and pagination.

### Movie Details
- Movie information.
- Poster and movie video player.
- Director and actors information.
- IMDb rating and movie specifications.
- Movie comments and admin replies.

### Authentication
- User registration.
- User login.
- User profile.
- Profile editing.
- Secure authentication using HTTP-only cookies.

### Watchlist
- Add movies to watchlist.
- Remove movies from watchlist.
- Display saved movies.
- Guest watchlist persistence using localStorage.
- Authenticated watchlist synchronization with Laravel API.

### Dashboard
- Administrative dashboard.
- User management.
- Movie management.
- Genre management.
- Slider management.
- Dashboard statistics.

### User Interface
- Responsive layouts.
- Reusable components.
- Dark-themed interface.
- Form validation.
- API error notifications.

## 🏗️ Architecture Highlights

### Feature-First Modular Architecture

The project follows a Feature-First structure to keep related components, APIs, types, and business logic together.

### Project Structure

```text
src/
├── app/
│   ├── api/
│   ├── dashboard/
│   ├── films/
│   ├── profile/
│   └── watchlist/
│
├── components/
│   ├── shared/
│   └── dashboard/
│
├── features/
│   ├── auth/
│   ├── comments/
│   ├── dashboard/
│   ├── genres/
│   ├── home/
│   ├── movies/
│   ├── sliders/
│   ├── users/
│   └── watchlist/
│
├── hooks/
├── lib/
│   ├── api/
│   └── auth/
│
├── store/
│   └── api/
│
├── constants/
├── context/
└── types/
```

### Architecture Principles

- Feature-based code organization.
- Separation of UI and API logic.
- Reusable shared components.
- Centralized API configuration.
- Typed application state.
- Server and client component separation.

## 🛠️ Tech Stack & Packages

| Technology / Package | Purpose |
|---|---|
| Next.js 16 | React framework and App Router |
| React 19 | UI library |
| TypeScript | Static type checking |
| Redux Toolkit | Client-side state management |
| RTK Query | API requests and server-state caching |
| Tailwind CSS 4 | Utility-first styling |
| Material UI 9 | UI components |
| Zod | Form and data validation |
| React Toastify | Notifications |
| Swiper | Sliders and carousels |
| Emotion | CSS-in-JS styling |

## 🔗 Backend Integration

The frontend communicates with a separate Laravel RESTful API.

### Server Components

Server Components are used to fetch public initial data, such as:

- Homepage content.
- Public movie listings.
- Movie details.

### Client-side API Requests

Interactive and authenticated requests use RTK Query and Next.js Route Handlers.

The request flow is:

```text
Client Component
       |
       v
    RTK Query
       |
       v
Next.js Route Handler (BFF)
       |
       v
   Laravel API
```

This architecture keeps authentication tokens away from browser JavaScript and centralizes communication with the backend.

## 🔐 Authentication

Authentication is implemented using Laravel Sanctum Personal Access Tokens.

The frontend uses HTTP-only cookies to store authentication tokens.

Authentication flow:

1. User submits login credentials.
2. Next.js Route Handler sends the request to Laravel.
3. Laravel returns an access token.
4. Next.js stores the token in an HTTP-only cookie.
5. Authenticated Route Handlers read the cookie.
6. The token is forwarded to Laravel through the Bearer Authorization header.

Tokens are not stored in localStorage or sessionStorage.

## 🗃️ State Management

The project uses Redux Toolkit and RTK Query for state management.

### RTK Query

Used for:

- API communication.
- Server-state caching.
- Loading and error states.
- Cache invalidation.
- Data synchronization.

### Redux Toolkit

Used for client-side state management.

### Entity Adapter

`createEntityAdapter` is used in the watchlist feature to manage normalized movie data and provide selectors.

### Local Storage

localStorage is used for guest watchlist persistence.

Authenticated watchlist data is synchronized with the Laravel backend.

## ✅ Validation & Error Handling

### Zod

Zod is used for client-side form validation.

### TypeScript

TypeScript provides static type checking across application features.

### API Error Handling

RTK Query provides centralized handling for common API errors, while form-specific validation errors are handled inside the relevant forms.

React Toastify is used to display notifications.

## ⚙️ Installation

### Requirements

- Node.js
- npm
- Laravel API running locally or on a configured server

### 1. Clone the Repository

```bash
git clone <FRONTEND_REPOSITORY_URL>
```

### 2. Navigate to the Project

```bash
cd test5_ts
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment

Create a `.env.local` file in the project root:

```env
LARAVEL_API_URL=http://127.0.0.1:8000/api
```

Make sure the Laravel API is running and accessible at the configured address.

### 5. Start the Development Server

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

## 📦 Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## 🔗 Related Projects

- **Backend (Laravel API):** [Movinama API](https://github.com/devamirsadeghian/movinama_api)
- **Frontend (Next.js):** [Movinama Frontend](https://github.com/devamirsadeghian/Movinama-Frontend)


## 📄 License

This project is developed for educational and portfolio purposes.