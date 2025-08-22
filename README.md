# AIero - AI Company Website

A modern, responsive AI company website built with cutting-edge web technologies. Features a pixel-perfect design implementation with interactive components, smooth animations, and comprehensive business sections.

![AIero Website](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.17-blue)

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Full type safety and developer experience
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **React Router 6** - Client-side routing with SPA mode
- **Lucide React** - Modern icon library

### Backend
- **Express 5** - Fast, unopinionated web framework
- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe server development

### Development Tools
- **Vitest** - Fast unit testing framework
- **ESLint & Prettier** - Code linting and formatting
- **PostCSS** - CSS processing and optimization
- **PNPM** - Fast, disk space efficient package manager

### Design System
- **Custom Gradients** - AI-themed color schemes
- **Sora & Manrope Fonts** - Modern typography
- **Responsive Design** - Mobile-first approach
- **Accessibility** - WCAG compliant components

## 📁 Project Structure

```
┌── client/                    # React SPA frontend
│   ├── components/           # Reusable UI components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── HeroSection.tsx  # Landing hero section
│   │   ├── FeatureCards.tsx # AI capabilities showcase
│   │   ├── CapabilitiesSection.tsx # Interactive tabs
│   │   ├── PricingSection.tsx # Pricing plans
│   │   ├── TestimonialsSection.tsx # Client feedback
│   │   ├── BlogSection.tsx  # Article cards
│   │   ├── Footer.tsx       # Footer with contact form
│   │   └── ui/              # Radix UI components
│   ├── pages/               # Route components
│   │   ├── Index.tsx        # Homepage
│   │   └── NotFound.tsx     # 404 page
│   ├── App.tsx              # App entry point with routing
│   └── global.css           # Tailwind & custom styles
├── server/                   # Express API backend
│   ├── routes/              # API route handlers
│   └── index.ts             # Server configuration
├── shared/                   # Shared types & interfaces
│   └── api.ts               # API type definitions
└── public/                   # Static assets
```

## 🛠️ Quick Start

### Prerequisites
- **Node.js** 18+ (recommended: use `nvm`)
- **PNPM** 8+ (faster than npm/yarn)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aiero-website
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   - Frontend: `http://localhost:8080`
   - API endpoints: `http://localhost:8080/api/*`

## 📜 Available Scripts

```bash
# Development
pnpm dev          # Start dev server (client + server)
pnpm dev:client   # Start only frontend dev server
pnpm dev:server   # Start only backend dev server

# Building
pnpm build        # Build for production
pnpm build:client # Build only frontend
pnpm build:server # Build only backend

# Testing
pnpm test         # Run all tests
pnpm test:watch   # Run tests in watch mode
pnpm test:ui      # Run tests with UI

# Code Quality
pnpm lint         # Lint code with ESLint
pnpm lint:fix     # Fix linting issues
pnpm format       # Format code with Prettier
pnpm format:fix   # Fix formatting issues
pnpm typecheck    # TypeScript type checking

# Production
pnpm start        # Start production server
pnpm preview      # Preview production build
```

## 🎨 Design System

### Color Palette
```css
/* Primary Gradients */
--gradient-primary: linear-gradient(102deg, #8258C8 0.77%, #6766C8 32.11%, #2C84C8 100.27%)
--gradient-secondary: linear-gradient(113deg, #45D0BD 2.7%, #44B6E9 98.55%)
--gradient-dark: linear-gradient(151deg, #542F2F 1.5%, #111 44.85%)

/* Brand Colors */
--primary-purple: #8258C8
--primary-blue: #6766C8
--secondary-teal: #45D0BD
--accent-red: #EF6464
```

### Typography
- **Headings**: Sora (Google Fonts)
- **Body Text**: Manrope (Google Fonts)
- **Brand**: Custom Earth Phototype fallback

### Responsive Breakpoints
```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet portrait */
lg: 1024px  /* Tablet landscape */
xl: 1280px  /* Desktop */
2xl: 1536px /* Large desktop */
```

## 🧩 Component Architecture

### Core Components

#### Header (`/components/Header.tsx`)
- Responsive navigation menu
- Logo and brand identity
- Contact CTA button
- Mobile-friendly design

#### HeroSection (`/components/HeroSection.tsx`)
- Main value proposition
- Statistics cards (500K users, AI transformation)
- Call-to-action buttons
- Background imagery and effects

#### FeatureCards (`/components/FeatureCards.tsx`)
- AI Chatbot capabilities
- Dashboard analytics
- OpenAI integration
- Interactive hover effects

#### CapabilitiesSection (`/components/CapabilitiesSection.tsx`)
- Tabbed interface for AI solutions
- RPA, Data Analysis, Market Research
- Dynamic content switching
- Professional presentation

#### PricingSection (`/components/PricingSection.tsx`)
- 4-tier pricing strategy
- Popular plan highlighting
- Feature comparisons
- Conversion-optimized design

#### TestimonialsSection (`/components/TestimonialsSection.tsx`)
- Client success stories
- Social proof statistics
- Interactive navigation
- Trust-building elements

#### BlogSection (`/components/BlogSection.tsx`)
- Latest AI insights
- Article previews
- Category filtering
- Engagement features

#### Footer (`/components/Footer.tsx`)
- Contact information
- Lead generation form
- Company links
- Social media integration

## 🔧 Development Guidelines

### Code Style
- **ESLint + Prettier** for consistent formatting
- **TypeScript strict mode** for type safety
- **Functional components** with hooks
- **CSS-in-JS** avoided in favor of Tailwind classes

### Component Patterns
```tsx
// Preferred component structure
interface ComponentProps {
  title: string;
  description?: string;
  className?: string;
}

export default function Component({ title, description, className }: ComponentProps) {
  return (
    <div className={cn("base-classes", className)}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  );
}
```

### State Management
- **React hooks** for local state
- **URL state** for navigation
- **Context API** for global state (if needed)
- **React Query** for server state (already configured)

### API Integration
```typescript
// Example API call with type safety
import { DemoResponse } from '@shared/api';

const fetchDemo = async (): Promise<DemoResponse> => {
  const response = await fetch('/api/demo');
  return response.json();
};
```

## 🚀 Deployment

### Production Build
```bash
# Create optimized production build
pnpm build

# Test production build locally
pnpm start
```

### Environment Variables
```bash
# .env.production
NODE_ENV=production
PORT=3000
API_BASE_URL=https://api.aiero.com
```

### Hosting Options

#### Recommended Platforms
1. **Vercel** - Optimal for React/TypeScript apps
2. **Netlify** - Great for static sites with functions
3. **Railway** - Full-stack deployment
4. **Fly.io** - Global edge deployment

#### Docker Deployment
```dockerfile
# Production Dockerfile included
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

### Unit Tests
```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate coverage report
pnpm test:coverage
```

### E2E Testing
```bash
# Install Playwright (optional)
pnpm add -D @playwright/test

# Run E2E tests
pnpm test:e2e
```

## 🤝 Contributing

### Development Workflow
1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Commit Convention
```bash
feat: add new AI capabilities section
fix: resolve mobile navigation issues
docs: update component documentation
style: improve responsive design
refactor: optimize component structure
test: add unit tests for pricing section
```

### Code Review Checklist
- [ ] TypeScript types are properly defined
- [ ] Components are responsive (mobile-first)
- [ ] Accessibility standards are met
- [ ] Performance is optimized
- [ ] Tests are included
- [ ] Documentation is updated

## 📈 Performance Optimization

### Built-in Optimizations
- **Vite bundling** with tree-shaking
- **Code splitting** by routes
- **Image optimization** with proper formats
- **CSS purging** removes unused styles
- **Gzip compression** for static assets

### Performance Monitoring
```typescript
// Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 🔒 Security

### Security Features
- **CORS configuration** for API endpoints
- **Input validation** with Zod schemas
- **XSS protection** via React's built-in escaping
- **HTTPS enforcement** in production
- **Environment variable protection**

## 📚 Resources

### Documentation
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

### Design References
- [Original Figma Design](link-to-figma-file)
- [Component Storybook](link-to-storybook)
- [Design System Guide](link-to-design-docs)

## 🆘 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Or use different port
PORT=3001 pnpm dev
```

#### TypeScript Errors
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
pnpm typecheck
```

#### Styling Issues
```bash
# Rebuild CSS
rm -rf node_modules/.cache
pnpm dev
```

### Getting Help
1. **Check Issues** on GitHub
2. **Search Documentation** above
3. **Create New Issue** with reproduction steps
4. **Join Community** Discord/Slack

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Frontend Lead**: [Your Name](mailto:you@email.com)
- **Backend Lead**: [Team Member](mailto:backend@email.com)
- **Design Lead**: [Designer](mailto:design@email.com)

---

**Built with ❤️ by the AIero team**

> Transforming industries with cutting-edge AI solutions, empowering businesses worldwide.
