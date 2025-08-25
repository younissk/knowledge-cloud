# Supabase Authentication Setup

This project now uses Supabase for authentication without requiring any custom database tables.

## Environment Variables

Make sure you have these environment variables set in your `.env` file:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_API_KEY=your_supabase_anon_key
```

## Features

- **Sign Up**: Users can create new accounts with email and password
- **Sign In**: Existing users can log in with their credentials
- **Session Management**: Automatic session persistence and restoration
- **Protected Routes**: Routes are protected based on authentication status
- **No Database Tables**: Uses Supabase's built-in auth service only

## How It Works

1. **Authentication Flow**: Uses Supabase's `supabase.auth` methods
2. **Session Persistence**: Automatically handles login state across browser sessions
3. **Route Protection**: Redirects unauthenticated users to login page
4. **User Context**: Provides user information throughout the app

## Usage

### Sign Up

- Navigate to `/login`
- Click "Sign Up" button
- Enter email and password (minimum 6 characters)
- Submit to create account

### Sign In

- Navigate to `/login`
- Enter existing email and password
- Submit to authenticate

### Logout

- Click the "Logout" button in the header
- Automatically redirected to login page

## Technical Implementation

- **Supabase Client**: Configured in `src/lib/supabase.ts`
- **Auth Context**: Manages authentication state in `src/contexts/AuthContext.tsx`
- **Auth Utils**: Helper functions in `src/lib/auth-utils.ts`
- **Protected Routes**: Component wrapper for authenticated-only pages

## Next Steps

When you're ready to add custom user data:

1. Create a `profiles` table in Supabase
2. Add RLS policies for security
3. Extend the User interface in `auth-utils.ts`
4. Add profile management features

## Testing

1. Start the development server: `npm run dev`
2. Navigate to the app
3. Try signing up with a new email
4. Test login/logout functionality
5. Verify protected routes work correctly
