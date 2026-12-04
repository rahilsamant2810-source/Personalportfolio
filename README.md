# Rahil Samant - Aerospace Engineering Portfolio

A premium, futuristic personal portfolio website for Rahil Samant, a Mechanical Engineering student at PCCOE, Pune, aspiring to become an Aeronautical/Aerospace Engineer.

## Features

- **Aviation-Inspired Design**: Dark midnight-blue theme with metallic silver and electric-blue accents, inspired by Boeing, Airbus, Rolls-Royce, and NASA
- **Interactive 3D CAD Laboratory**: View and interact with STL, OBJ, GLB, and GLTF models using Three.js and React Three Fiber
- **Comprehensive Portfolio Sections**:
  - Home with cinematic hero animation
  - About Me with engineering journey
  - Achievements & Certifications
  - Projects with CAD model integration
  - Skills with proficiency visualization
  - Aviation Interests
  - Contact form
- **Secure Admin Dashboard**: Supabase authentication with full CRUD operations
- **Content Management**: Upload images, certificates, CAD models, and manage all content
- **Responsive & Optimized**: Mobile-first design with smooth animations

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 20+ (required for Next.js 15)
- npm or yarn
- Supabase account
- Vercel account (for deployment)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rahil-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your `.env.local` with Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

5. Set up the database:
   - Go to your Supabase project SQL Editor
   - Run the contents of `supabase-schema.sql`
   - This creates all tables, policies, and storage buckets

6. Create an admin user:
   - In Supabase Authentication, create a new user with your email
   - Or use the Supabase dashboard to invite yourself

7. Run the development server:
```bash
npm run dev
```

8. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard pages
│   │   ├── login/         # Login page
│   │   └── dashboard/     # Dashboard with CRUD pages
│   ├── api/               # API routes
│   │   ├── admin/         # Admin CRUD APIs
│   │   └── upload/        # File upload API
│   ├── globals.css        # Global styles & theme
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main portfolio page
├── components/
│   ├── ui/                # Reusable UI components
│   ├── sections/          # Portfolio section components
│   ├── cad-lab/           # 3D CAD laboratory components
│   ├── admin/             # Admin-specific components
│   └── layout/            # Layout components (Navbar, Footer)
├── lib/
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   ├── supabase.ts        # Supabase client configuration
│   ├── data.ts            # Data fetching functions
│   └── hooks/             # Custom React hooks
└── public/
    └── models/            # Static 3D model files
```

## Admin Dashboard

Access the admin dashboard at `/admin/login`. Features include:

- **Profile Management**: Edit name, bio, contact info, social links
- **Achievements**: Add/edit/delete certifications, awards, leadership roles
- **Certifications**: Manage professional certificates with PDF/image uploads
- **Projects**: Full project management with technology tags, images, links
- **Skills**: Categorized skills with proficiency levels
- **Aviation Interests**: Manage aerospace passion areas
- **CAD Models**: Upload and organize 3D models for the interactive viewer
- **Settings**: Theme customization, security, data export/import

## 3D Model Support

The CAD Laboratory supports:
- **GLTF/GLB**: Full scene support with materials, animations
- **STL**: Single mesh geometry
- **OBJ**: Geometry with basic materials

Models can be uploaded via the admin dashboard and will be available in the interactive 3D viewer.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (your production URL)
4. Deploy!

### Environment Variables for Production

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

## Customization

### Theme Colors

Edit `src/app/globals.css` to customize the color scheme:
- `--primary`: Electric blue (`#0ea5e9`)
- `--secondary`: Dark slate (`#1e293b`)
- `--background`: Midnight blue (`#020617`)
- `--card-bg`: Card background (`#0f172a`)

### Content

All content is managed through the admin dashboard. No code changes needed for:
- Profile information
- Achievements & certifications
- Projects & CAD models
- Skills & proficiency levels
- Aviation interests

## Performance

- Static generation for optimal performance
- Image optimization with Next.js Image component
- Lazy loading for 3D models and images
- Code splitting and bundle optimization
- Edge-ready API routes

## Security

- Supabase Row Level Security (RLS) policies
- Service role key only used server-side
- Admin authentication required for all mutations
- CORS and security headers configured
- Input validation on all API endpoints

## License

MIT License - feel free to use this as a template for your own portfolio!

## Support

For questions or issues, please open a GitHub issue.