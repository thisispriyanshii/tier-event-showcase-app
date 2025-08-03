# Tier Event Showcase App

A Next.js application that showcases events filtered by user membership tiers. Users can view events based on their subscription level (Free, Silver, Gold, Platinum) and upgrade their tier to access premium events.

## Features

- 🔐 **Authentication**: Secure user authentication with Clerk
- 🎫 **Tier-based Events**: Events filtered by membership tiers
- 🎨 **Dark Mode UI**: Modern dark theme with responsive design
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- 🖼️ **Dynamic Images**: Relevant images for each event type
- ⬆️ **Tier Upgrades**: In-app tier management system

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Clerk
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel

## Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- Supabase account
- Clerk account

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd tier-event-showcase-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Supabase Database
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 4. Database Setup

1. Create a new Supabase project
2. Run the migration files in `supabase/migrations/`:
   ```sql
   -- Run the SQL from 20250801000000_create_events_table.sql
   -- Run the SQL from 20250801000000_add_rls_policies.sql
   ```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Demo User Credentials

### Free Tier User
- **Email**: `demo-free@example.com`
- **Password**: `demo123456`
- **Access**: Free events only

### Silver Tier User
- **Email**: `demo-silver@example.com`
- **Password**: `demo123456`
- **Access**: Free + Silver events

### Gold Tier User
- **Email**: `demo-gold@example.com`
- **Password**: `demo123456`
- **Access**: Free + Silver + Gold events

### Platinum Tier User
- **Email**: `demo-platinum@example.com`
- **Password**: `demo123456`
- **Access**: All events (Free + Silver + Gold + Platinum)

## Event Tiers

- **Free**: Community meetups, basic workshops
- **Silver**: Tech conferences, networking events
- **Gold**: Exclusive hackathons, VIP dinners
- **Platinum**: Executive summits, private galas

## Project Structure

```
tier-event-showcase-app/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── components/      # App-specific components
│   │   ├── sign-in/         # Authentication pages
│   │   ├── sign-up/         # Registration pages
│   │   └── page.tsx         # Main events page
│   ├── components/          # Reusable components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── types/              # TypeScript type definitions
├── supabase/
│   └── migrations/         # Database migrations
└── public/                 # Static assets
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set the same environment variables in your Vercel project settings.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository.
