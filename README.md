# KnowledgeFlix - Netflix Clone Demo

A simple Netflix clone demo built with React, TypeScript, Vite, and Mantine UI, featuring real video content from Supabase.

## Features

- **Authentication**: Login system with demo credentials
- **Video Browsing**: Home page with video grid from Supabase database
- **Video Details**: Individual video pages with watch functionality
- **Subscription Plans**: Multiple subscription tiers with mock payment
- **Responsive Design**: Mobile-friendly interface using Mantine components
- **Real Data**: Videos fetched from Supabase database

## Demo Credentials

- **Email**: `demo@example.com`
- **Password**: `password`

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up environment variables:

   ```bash
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_API_KEY=your_supabase_anon_key
   ```

3. Start development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

5. Login with the demo credentials above

## Database Schema

The application expects a `videos` table in Supabase with the following structure:

```sql
CREATE TABLE videos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    content_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Available Routes

- `/login` - Login page (redirects from `/`)
- `/home` - Video browsing homepage
- `/movie/:id` - Individual video watch page
- `/subscription` - Subscription plans and payment

## Technology Stack

- **Frontend**: React 19 + TypeScript + Vite
- **UI Components**: Mantine UI
- **Routing**: React Router v7
- **Icons**: Tabler Icons
- **Styling**: CSS-in-JS with Mantine
- **Backend**: Supabase (Database & Auth)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx     # Navigation header
│   ├── ProtectedRoute.tsx # Route protection
│   └── VideoCard.tsx  # Video display component
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state
├── lib/                # Utility functions
│   ├── supabase.ts    # Supabase client & functions
│   └── auth-utils.ts  # Authentication utilities
├── pages/              # Page components
│   ├── LoginPage.tsx   # Login form
│   ├── HomePage.tsx    # Video grid
│   ├── MovieWatchPage.tsx # Video details
│   └── SubscriptionPage.tsx # Subscription plans
├── types/              # TypeScript type definitions
│   └── video.ts       # Video data types
├── App.tsx             # Main app with routing
└── main.tsx            # App entry point
```

## Build

```bash
npm run build
```

## Notes

This application integrates with Supabase for:

- User authentication
- Video data storage and retrieval
- Real-time updates

In a production environment, you would also integrate with:

- Payment processors (Stripe)
- Video streaming services
- User management systems
