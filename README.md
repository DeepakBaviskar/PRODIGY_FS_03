# Local Store E-commerce Platform

A modern, full-stack e-commerce platform built for a single fashion brand. Features a complete shopping experience with product browsing, cart management, secure checkout, order tracking, and an admin dashboard for order management.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-Latest-3ecf8e)

## Features

### Customer Features
- **Product Catalog**: Browse products with filtering by category, size, and color
- **Product Details**: View detailed product information with size and color selection
- **Shopping Cart**: Add, remove, and update quantities with persistent cart state
- **User Authentication**: Secure sign-up and login with email verification via Supabase Auth
- **Checkout Process**: Complete order placement with shipping address and order summary
- **Order Tracking**: Track order status with visual timeline (Pending → Processing → Shipped → Delivered)
- **User Account**: View profile and manage personal information

### Admin Features
- **Order Management Dashboard**: View all customer orders with status updates
- **Order Status Updates**: Change order status (pending, processing, shipped, delivered)
- **Real-time Order Display**: See customer details, order items, and shipping information

### Technical Features
- **Server-Side Rendering**: Optimized page loads with Next.js 16 App Router
- **Row Level Security**: Database-level security with Supabase RLS policies
- **Responsive Design**: Mobile-first design with Tailwind CSS v4
- **Type Safety**: Full TypeScript implementation with Zod validation
- **Modern UI Components**: shadcn/ui component library with Radix UI primitives

## Tech Stack

### Frontend
- **Framework**: Next.js 16.0 with React 19.2
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with PostCSS
- **UI Components**: shadcn/ui, Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **State Management**: React hooks with localStorage persistence

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with email/password
- **API**: Next.js Server Actions and Route Handlers
- **ORM**: Supabase Client (direct SQL queries)

### Deployment
- **Platform**: Vercel
- **Edge Runtime**: Middleware for auth token refresh
- **Analytics**: Vercel Analytics

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: 18.x or higher
- **npm**, **yarn**, **pnpm**, or **bun**: Any package manager
- **Supabase Account**: For database and authentication

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/DeepakBaviskar/PRODIGY_FS_03.git
cd PRODIGY_FS_03
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: For development email redirects
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
```

**To get your Supabase credentials:**
1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Create a new project or select an existing one
3. Navigate to Project Settings > API
4. Copy the Project URL and anon/public key

### 4. Database Setup

Run the SQL scripts in order to set up your database schema:

#### Option A: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run each script in the `scripts/` folder in order:
   - `001_create_tables.sql` - Creates all tables and RLS policies
   - `002_create_profile_trigger.sql` - Sets up automatic profile creation
   - `003_seed_products.sql` - Populates with sample products
   - `004_create_admin_user.sql` - Creates an admin user (optional)

#### Option B: Using v0 Integration
If you're using v0, the scripts will be automatically executed when you connect the Supabase integration.

### 5. Run Development Server

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                          # Next.js app router pages
│   ├── account/                  # User account page
│   ├── admin/                    # Admin dashboard
│   ├── auth/                     # Authentication pages
│   │   ├── login/               # Login page
│   │   ├── signup/              # Sign up page
│   │   └── check-email/         # Email verification notice
│   ├── cart/                     # Shopping cart page
│   ├── checkout/                 # Checkout page
│   ├── orders/[id]/             # Order tracking page
│   ├── products/[id]/           # Product detail page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Homepage/product listing
│   └── globals.css              # Global styles with design tokens
├── components/                   # React components
│   ├── admin/                   # Admin-specific components
│   ├── ui/                      # shadcn/ui components
│   ├── add-to-cart-button.tsx  # Add to cart functionality
│   └── logout-button.tsx        # Logout component
├── hooks/                        # Custom React hooks
│   ├── use-cart.ts              # Shopping cart state management
│   └── use-toast.ts             # Toast notifications
├── lib/                          # Utility libraries
│   ├── supabase/                # Supabase client configurations
│   │   ├── client.ts            # Browser client
│   │   ├── server.ts            # Server client
│   │   └── proxy.ts             # Middleware helper
│   └── utils.ts                 # Utility functions
├── scripts/                      # Database migration scripts
│   ├── 001_create_tables.sql
│   ├── 002_create_profile_trigger.sql
│   ├── 003_seed_products.sql
│   └── 004_create_admin_user.sql
├── types/                        # TypeScript type definitions
│   └── index.ts                 # Shared types
├── public/                       # Static assets
└── proxy.ts                      # Next.js middleware for auth

```

## Database Schema

### Tables

#### `products`
- Product catalog with pricing, images, and inventory
- Fields: id, name, description, price, image_url, category, sizes, colors, stock

#### `profiles`
- User profile information linked to Supabase Auth
- Fields: id, email, full_name, created_at

#### `orders`
- Customer orders with status tracking
- Fields: id, user_id, total, status, shipping_address, created_at

#### `order_items`
- Individual items within each order
- Fields: id, order_id, product_id, quantity, size, color, price

### Row Level Security (RLS)

All tables have RLS enabled with policies that:
- Allow public read access to products
- Restrict user data to authenticated owners
- Grant admin users full access to orders
- Protect order items through order ownership

## Usage

### For Customers

1. **Browse Products**: Visit the homepage to see all available products
2. **View Details**: Click on any product to see sizes, colors, and description
3. **Add to Cart**: Select size/color and add items to your cart
4. **Create Account**: Sign up for an account (required for checkout)
5. **Checkout**: Complete your order with shipping information
6. **Track Order**: View order status on the order tracking page

### For Admins

1. **Access Admin Dashboard**: Navigate to `/admin` (requires admin user)
2. **View Orders**: See all customer orders with details
3. **Update Status**: Change order status to reflect fulfillment progress
4. **View Customer Info**: Access customer details and shipping addresses

To create an admin user, run the `004_create_admin_user.sql` script with your email.

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

### Environment Variables in Production

Make sure to set the same environment variables in your Vercel project settings under "Environment Variables".

## Development

### Key Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

### Mock Data

When Supabase is not configured, the app displays mock products to allow for UI development and testing without a database connection.

## Security Considerations

- All database tables use Row Level Security (RLS)
- Authentication tokens are automatically refreshed via middleware
- User passwords are securely hashed by Supabase Auth
- API routes validate user sessions before processing requests
- Admin access is controlled via user metadata flags

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Open an issue on GitHub
- Check the [Next.js Documentation](https://nextjs.org/docs)
- Visit [Supabase Documentation](https://supabase.com/docs)

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Database and Auth by [Supabase](https://supabase.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)

---

Made with ❤️ for modern e-commerce
