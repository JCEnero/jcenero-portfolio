# Admin Dashboard Setup Guide

This guide will help you set up and configure the secured admin dashboard for your portfolio site.

## Overview

The admin dashboard allows you to:
- Manage projects (Create, Read, Update, Delete)
- Manage blog posts with markdown support
- Manage certifications
- All changes reflect immediately on your live portfolio
- Protected by Supabase authentication

## Prerequisites

- A Supabase account (free tier is sufficient)
- Node.js and npm/pnpm installed

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/log in
2. Click "New Project"
3. Fill in the project details:
   - **Name**: `jcenero-portfolio` (or your preferred name)
   - **Database Password**: Generate a strong password and save it
   - **Region**: Choose the region closest to your audience
4. Click "Create new project"
5. Wait for the project to be provisioned (2-3 minutes)

## Step 2: Get Environment Variables

1. In your Supabase dashboard, go to **Settings → API**
2. Copy the following values:
   - **Project URL**: Found under "Project API keys"
   - **anon/public key**: Found under "Project API keys" (the one labeled "anon public")

## Step 3: Configure Environment Variables

1. Create a `.env` file in your project root (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Important**: Never commit `.env` to git. It's already in `.gitignore`.

## Step 4: Set Up Database Schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy the contents of `supabase/schema.sql`
4. Paste it into the SQL Editor
5. Click **Run** (or press Ctrl+Enter)

This will create:
- `projects` table with RLS policies
- `blog_posts` table with RLS policies
- `certifications` table with RLS policies
- Triggers for automatic `updated_at` timestamps
- Sample data to get you started

## Step 5: Enable Email Authentication

1. In Supabase dashboard, go to **Authentication → Providers**
2. Click on **Email**
3. Ensure "Enable Email provider" is toggled ON
4. Optionally, enable "Confirm email" (recommended for production)
5. Save changes

## Step 6: Create Your Admin Account

1. In Supabase dashboard, go to **Authentication → Users**
2. Click "Add User"
3. Enter your email and password
4. Click "Save"
5. The user will be created automatically (no email confirmation needed for development)

## Step 7: Start the Development Server

```bash
npm run dev
```

Or if using pnpm:
```bash
pnpm dev
```

## Step 8: Access the Admin Dashboard

1. Navigate to `http://localhost:5173/admin/login`
2. Enter the email and password you created in Step 6
3. You'll be redirected to the admin dashboard

## Admin Dashboard Features

### Dashboard Home (`/admin`)
- Overview of content counts (projects, blog posts, certifications)
- Quick action buttons to add new content
- Logout button

### Projects Manager (`/admin/projects`)
- **Create**: Add new projects with title, description, tech stack, category, etc.
- **Read**: View all projects in a card layout
- **Update**: Edit existing projects
- **Delete**: Remove projects (with confirmation)
- **Featured toggle**: Mark projects as featured (shows on homepage)

### Blog Manager (`/admin/blog`)
- **Create**: Write new blog posts with markdown content
- **Read**: View all blog posts (including drafts)
- **Update**: Edit existing posts
- **Delete**: Remove posts (with confirmation)
- **Published toggle**: Mark posts as published/draft
- Only published posts appear on the public blog page

### Certifications Manager (`/admin/certifications`)
- **Create**: Add new certifications
- **Read**: View all certifications
- **Update**: Edit existing certifications
- **Delete**: Remove certifications (with confirmation)

## Security Features

### Row Level Security (RLS)
- Public users can only read published content
- Only authenticated users can modify content
- Admin users can view all content (including drafts)

### Protected Routes
- All `/admin/*` routes require authentication
- Unauthenticated users are redirected to `/admin/login`
- Session is managed by Supabase auth

### Environment Variables
- Sensitive credentials are stored in `.env`
- Never hardcode API keys in the codebase
- `.env` is excluded from git

## Database Schema Reference

### Projects Table
```sql
- id: UUID (primary key)
- title: text
- description: text
- type: 'browser' | 'phone'
- tech: text[] (array of strings)
- year: text
- category: text
- viz: 'cloud' | 'cicd' | 'monitoring'
- image_url: text (optional)
- link: text (optional)
- featured: boolean
- created_at: timestamp
- updated_at: timestamp
```

### Blog Posts Table
```sql
- id: UUID (primary key)
- title: text
- excerpt: text
- content: text (markdown)
- date: text
- read_time: text
- tags: text[] (array of strings)
- published: boolean
- created_at: timestamp
- updated_at: timestamp
```

### Certifications Table
```sql
- id: UUID (primary key)
- name: text
- issuer: text
- year: text
- created_at: timestamp
- updated_at: timestamp
```

## Integration with Public Site

The public pages now fetch data dynamically from Supabase:

- **Home page**: Fetches featured projects (where `featured = true`)
- **Blog page**: Fetches published blog posts (where `published = true`)
- **About page**: Fetches all certifications

This means any changes you make in the admin dashboard reflect immediately on the live site without code changes.

## Troubleshooting

### "Missing Supabase environment variables" error
- Ensure `.env` file exists in the project root
- Check that `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set correctly
- Restart the dev server after adding environment variables

### "Failed to fetch projects" error
- Check that the database schema was applied correctly
- Verify RLS policies are enabled
- Check the browser console for detailed error messages

### Authentication not working
- Ensure email provider is enabled in Supabase
- Check that the user exists in Authentication → Users
- Verify your email and password are correct

### Admin routes redirecting to login
- This is expected behavior for unauthenticated users
- Ensure you're logged in with a valid Supabase user
- Check browser console for auth errors

## Optional: Image Upload with Supabase Storage

Currently, image URLs are entered manually. To enable direct image uploads:

1. In Supabase dashboard, go to **Storage**
2. Create a new bucket named `images`
3. Make it public (or keep private with signed URLs)
4. Update the admin components to include file upload functionality
5. Use `supabase.storage.from('images').upload()` to handle uploads

## Production Deployment

When deploying to production:

1. Add your environment variables to your hosting platform (Vercel, Netlify, etc.)
2. Enable email confirmation in Supabase Authentication settings
3. Consider using Supabase's "service_role" key for admin operations (server-side only)
4. Update RLS policies if you need more granular permissions
5. Set up custom domain in Supabase if desired

## Support

If you encounter issues:
- Check Supabase dashboard logs (Database → Logs)
- Check browser console for JavaScript errors
- Review the Supabase documentation: [supabase.com/docs](https://supabase.com/docs)

## File Structure

```
src/
├── admin/
│   ├── components/
│   │   └── ProtectedRoute.tsx    # Route protection wrapper
│   └── pages/
│       ├── AdminLogin.tsx        # Login page
│       ├── AdminDashboard.tsx    # Dashboard home
│       ├── AdminProjects.tsx     # Projects CRUD
│       ├── AdminBlog.tsx         # Blog CRUD
│       └── AdminCertifications.tsx  # Certifications CRUD
├── lib/
│   └── supabase.ts               # Supabase client config
└── [existing public pages now fetch from Supabase]
```

## Next Steps

1. Set up your Supabase project
2. Configure environment variables
3. Run the database schema
4. Create your admin account
5. Start adding content through the admin dashboard
6. Watch your portfolio update in real-time!
