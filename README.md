# KnowledgeFlix - Netflix Clone Demo

A simple Netflix clone demo built with React, TypeScript, Vite, and Mantine UI.

## Features

- **Authentication**: Login system with demo credentials
- **Movie Browsing**: Home page with movie grid
- **Movie Details**: Individual movie pages with watch functionality
- **Subscription Plans**: Multiple subscription tiers with mock payment
- **Responsive Design**: Mobile-friendly interface using Mantine components

## Demo Credentials

- **Email**: `demo@example.com`
- **Password**: `password`

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

4. Login with the demo credentials above

## Available Routes

- `/login` - Login page (redirects from `/`)
- `/home` - Movie browsing homepage
- `/movie/:id` - Individual movie watch page
- `/subscription` - Subscription plans and payment

## Technology Stack

- **Frontend**: React 19 + TypeScript + Vite
- **UI Components**: Mantine UI
- **Routing**: React Router v7
- **Icons**: Tabler Icons
- **Styling**: CSS-in-JS with Mantine

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx     # Navigation header
│   └── ProtectedRoute.tsx # Route protection
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state
├── pages/              # Page components
│   ├── LoginPage.tsx   # Login form
│   ├── HomePage.tsx    # Movie grid
│   ├── MovieWatchPage.tsx # Movie details
│   └── SubscriptionPage.tsx # Subscription plans
├── App.tsx             # Main app with routing
└── main.tsx            # App entry point
```

## Build

```bash
npm run build
```

## Notes

This is a demo application with mock data and simulated functionality. In a production environment, you would integrate with:

- Real authentication APIs
- Movie databases
- Payment processors (Stripe)
- Video streaming services
- User management systems
