# EatzHub - Zero Commission Food Delivery

EatzHub is a modern food delivery platform where **restaurants keep 100% of order value**. Built with Next.js 14, TypeScript, and Prisma.

## 🚀 Features

- **Zero Commission**: Restaurants keep 100% of order value
- **Modern UI**: Clean, mobile-first design with dark mode support
- **Real-time Updates**: Live order tracking and status updates
- **Merchant Dashboard**: Complete restaurant management system
- **Admin Panel**: Platform management and oversight tools with real-time metrics
- **Backend API**: Production-grade REST API with WebSocket support
- **SEO Optimized**: Server-side rendering with structured data
- **Accessible**: WCAG 2.1 AA compliant with keyboard navigation
- **Performance**: Lighthouse scores ≥90 across all metrics

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Cache & Queues**: Redis + BullMQ
- **Real-time**: WebSockets (Socket.io)
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Authentication**: JWT + Custom auth with secure sessions
- **Payments**: Stripe Connect (for merchant payouts)
- **Monitoring**: Prometheus metrics + Pino structured logging
- **Testing**: Vitest + Playwright + Lighthouse CI

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL database
- Redis server (optional for development)
- pnpm package manager

### Setup

1. **Clone and install dependencies**:
   \`\`\`bash
   git clone <repository-url>
   cd eatzhub
   pnpm install
   \`\`\`

2. **Set up environment variables**:
   \`\`\`bash
   cp .env.example .env
   # Edit .env with your configuration:
   # - DATABASE_URL (PostgreSQL connection string)
   # - REDIS_URL (Redis connection string)
   # - STRIPE_SECRET_KEY, STRIPE_PUBLISHABLE_KEY
   # - JWT_SECRET
   # - S3 credentials (if using file uploads)
   \`\`\`

3. **Set up the database**:
   \`\`\`bash
   pnpm db:push      # Push schema to database
   pnpm db:seed      # Seed with sample data
   \`\`\`

4. **Start the development servers**:
   \`\`\`bash
   # Terminal 1: Start Next.js frontend
   pnpm dev

   # Terminal 2: Start API backend (optional for admin features)
   pnpm api:dev
   \`\`\`

5. **Open the application**:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - API: [http://localhost:4000](http://localhost:4000)
   - Health Check: [http://localhost:4000/health](http://localhost:4000/health)
   - Metrics: [http://localhost:4000/metrics](http://localhost:4000/metrics)
   - OpenAPI: [http://localhost:4000/openapi.json](http://localhost:4000/openapi.json)

## 📁 Project Structure

\`\`\`
/app                 # Next.js App Router pages and API routes
  /admin            # Admin dashboard pages
  /dashboard        # Admin dashboard (metrics, orders, etc.)
  /merchant         # Merchant portal
/api                # Backend API server (Express + Socket.io)
/components          # Reusable UI components
  /ui               # shadcn/ui base components
  /merchant         # Merchant-specific components
  /admin            # Admin panel components
  /dashboard        # Dashboard components (metrics, charts)
  /layout           # Layout components (navbar, sidebar, footer)
/lib                # Utility functions and configurations
/prisma             # Database schema and migrations
/public             # Static assets
/scripts            # Database seeding and utility scripts
/tests              # Test files (unit and e2e)
\`\`\`

## 🎯 Key Routes

### Public Routes
- `/` - Homepage with restaurant discovery
- `/search` - Restaurant search and filtering
- `/r/[slug]` - Restaurant detail and menu
- `/checkout` - Order checkout flow
- `/order/[id]` - Order tracking
- `/about` - About EatzHub
- `/merchant` - Merchant landing page

### Merchant Routes (Protected)
- `/merchant/onboard` - Restaurant onboarding
- `/merchant/pricing` - Pricing information
- `/merchant/faq` - Frequently asked questions
- `/dashboard/merchant` - Merchant dashboard

### Admin Routes (Protected)
- `/dashboard` - Admin dashboard with metrics
- `/orders` - Order management
- `/live-orders` - Real-time order tracking
- `/drivers` - Driver management
- `/clients` - Customer management
- `/reviews` - Review moderation
- `/restaurants` - Restaurant management
- `/finances` - Financial reports
- `/system` - System settings

### API Endpoints
- `GET /health` - Health check
- `GET /metrics` - Prometheus metrics
- `GET /openapi.json` - OpenAPI schema
- `GET /api/dashboard/metrics` - Dashboard metrics (30-day stats)
- WebSocket events for real-time updates

## 🧪 Testing

\`\`\`bash
# Run unit tests
pnpm test

# Run e2e tests
pnpm test:e2e

# Run Lighthouse CI
pnpm lhci

# Type checking
pnpm typecheck

# Linting
pnpm lint
\`\`\`

## 🏗 Admin Backend Architecture

The admin backend is built as a production-grade API server with:

### Core Features
- **REST API**: Express.js with OpenAPI documentation
- **WebSockets**: Real-time updates via Socket.io
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis for session storage and caching
- **Job Queues**: BullMQ for background tasks
- **Authentication**: JWT-based auth with role-based access control (RBAC)
- **Payments**: Stripe Connect for platform + restaurant payouts

### Infrastructure
- **Health Checks**: `/health` endpoint for monitoring
- **Metrics**: Prometheus metrics at `/metrics`
- **Logging**: Structured JSON logs with Pino
- **Error Handling**: Centralized error handling with proper status codes
- **CORS**: Configured for frontend access
- **Security**: Helmet.js for security headers

### Database Schema
The Prisma schema includes:
- **Users**: Admin, restaurant owners, drivers, customers
- **Restaurants**: Restaurant profiles with Stripe Connect
- **Orders**: Complete order lifecycle tracking
- **Drivers**: Driver profiles with real-time location
- **Reviews**: Customer reviews and ratings
- **Analytics**: Platform metrics and statistics

## 🚀 Deployment

### Vercel (Frontend)
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend API
Deploy the API server to:
- **Railway**: Easy deployment with PostgreSQL + Redis
- **Render**: Free tier available
- **AWS/GCP**: For production scale
- **Docker**: Containerized deployment

\`\`\`bash
# Build API
pnpm api:build

# Start production server
NODE_ENV=production node api/dist/index.js
\`\`\`

## 📊 Performance Targets

- **Lighthouse Performance**: ≥90
- **Lighthouse Accessibility**: ≥90
- **Lighthouse Best Practices**: ≥90
- **Lighthouse SEO**: ≥90
- **Initial JS Bundle**: ≤180KB gzipped
- **Time to Interactive**: ≤3s on mid-tier mobile
- **API Response Time**: <200ms (p95)

## 🔒 Security Features

- CSRF protection on all forms
- SQL injection prevention with Prisma
- XSS protection with proper escaping
- Secure session management with JWT
- Rate limiting on API endpoints
- Content Security Policy headers
- Helmet.js security middleware
- RBAC for admin access control

## 🌍 SEO & Accessibility

- Server-side rendering for all public pages
- Structured data (JSON-LD) for restaurants
- Open Graph and Twitter Card meta tags
- Semantic HTML with proper ARIA labels
- Keyboard navigation support
- Screen reader compatibility
- High contrast color ratios

## 📝 Environment Variables

Required environment variables:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/eatzhub"

# Redis (optional for development)
REDIS_URL="redis://localhost:6379"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# API
PORT=4000
NEXT_PUBLIC_API_URL="http://localhost:4000"

# S3 Storage (optional)
S3_ENDPOINT="https://s3.amazonaws.com"
S3_BUCKET="eatzhub-uploads"
S3_ACCESS_KEY_ID="..."
S3_SECRET_ACCESS_KEY="..."
S3_REGION="us-east-1"
\`\`\`

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📞 Support

For support, email support@eatzhub.com or create an issue in this repository.
