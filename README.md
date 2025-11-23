# Chama Wallet Frontend 🚀

[![Next.js](https://img.shields.io/badge/Next.js-15.0.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue)](https://typescriptlang.org/)
[![PWA](https://img.shields.io/badge/PWA-Ready-green)](https://web.dev/what-are-pwas/)
[![Jest](https://img.shields.io/badge/Tested_with_Jest-blueviolet)](https://jestjs.io/)
[![Framer Motion](https://img.shields.io/badge/Animated_with-Framer_Motion-orange)](https://www.framer.com/motion/)
[![WCAG AA](https://img.shields.io/badge/A11y-WCAG_2.1_AA-brightgreen)](https://www.w3.org/WAI/WCAG2A-Conformance)

Real-time fintech frontend with authentication, dashboard, PWA capabilities, and enterprise-grade animations & accessibility.

## ✨ Features

- 🔐 **Complete Authentication** (JWT-based with auto-refresh)
- 📊 **Professional Dashboard** with real-time stats & analytics
- 📱 **Progressive Web App** (Works offline, installable)
- 🎨 **Modern UI** with skeleton loading & error boundaries
- 🔒 **Type-Safe** API integration with proper error handling
- 📈 **TanStack Query** for efficient data fetching
- 🎯 **Form Validation** with React Hook Form + Zod schemas
- 💨 **Fast & Responsive** with Next.js 15 optimizations

## 🛠️ Tech Stack

| Category          | Technology         | Version | Description                                      |
|-------------------|--------------------|---------|--------------------------------------------------|
| **Framework**     | Next.js           | 15.0.0 | React full-stack framework with App Router      |
| **Language**      | TypeScript        | 5.0.0  | Type-safe JavaScript                            |
| **Styling**       | Tailwind CSS      | 4.0.0  | Utility-first CSS framework                      |
| **State Mgmt**    | TanStack Query    | 5.0.0  | Server state management                         |
| **Forms**         | React Hook Form   | 7.0.0  | Modern form management                          |
| **Validation**    | Zod               | 4.0.0  | TypeScript-first schema validation              |
| **Icons**         | Lucide React      | 0.5.0  | Beautiful SVG icons                             |
| **Testing**       | Jest + RTL        | Latest | Unit & integration testing framework            |
| **PWA**          | ServiceWorker     |        | Offline support & install prompts               |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/your-github-username/chama-wallet-ui.git
cd chama-wallet-ui

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Environment Variables
```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000

# Application Settings
NEXT_PUBLIC_APP_ENV=development
```

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run specific test file
npm test -- --testPathPattern=button.test
```

### Test Structure
```
📁 __tests__/
├── unit/                # Unit tests
│   ├── components/      # Component tests
│   ├── hooks/          # Custom hook tests
│   └── utils/          # Utility function tests
├── integration/         # Integration tests
│   ├── auth-flow.test.tsx
│   └── pwa.test.tsx
└── e2e/               # End-to-end tests (future)
```

### Writing Tests
```tsx
// Button component test example
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/ui/button';

describe('Button Component', () => {
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('handles click events', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();

    render(<Button onClick={handleClick}>Test</Button>);
    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Test Coverage Goals
- **Statements**: 70%+ (target: 80%)
- **Branches**: 70%+ (target: 80%)
- **Functions**: 70%+ (target: 80%)
- **Lines**: 70%+ (target: 80%)

## 📱 Progressive Web App

### PWA Features
- ✅ **Install Prompts** - Smart native install banners
- ✅ **Service Worker** - Offline caching & background sync
- ✅ **Web App Manifest** - Native app-like experience
- ✅ **Offline Support** - Graceful degradation
- ✅ **Push Notifications** - Real-time alerts (framework ready)

### Browser Compatibility
- ✅ Chrome/Edge (Full PWA support)
- ✅ Firefox (Install support)
- ✅ Safari (Limited PWA support)
- ✅ Mobile browsers (Full support)

### Testing PWA Features
```bash
# Start production server
npm run build && npm start

# Visit http://localhost:3000 in supported browser
# Look for "Install" / "Add to Home Screen" option
```

## 🎨 Advanced Animations & Micro-Interactions

### Animation System
- ✨ **Framer Motion Integration** - GPU-accelerated animations
- 🎭 **20+ Preset Animations** - Fade, scale, slide, stagger effects
- 🔄 **Interactive States** - Hover, tap, and focus animations
- 📱 **Responsive Scaling** - Performance optimized for mobile
- 🎯 **Accessibility Compliant** - Reduced motion support

### Animated Components
```tsx
// Enhanced button variants
<AnimatedButton animation="hover">Standard Hover</AnimatedButton>
<AnimatedButton animation="bounce">Bouncy Button</AnimatedButton>
<AnimatedSuccessButton onSuccess>✓ Success!</AnimatedSuccessButton>
<AnimatedLoadingButton loading>Processing...</AnimatedLoadingButton>

// Card with stagger entrance
<StaggeredGrid>
  <AnimatedCard variant="stagger">Card 1</AnimatedCard>
  <AnimatedCard variant="stagger">Card 2</AnimatedCard>
</StaggeredGrid>

// Page transitions
<PageTransition>
  <YourPageContent />
</PageTransition>
```

### Dashboard Micro-Interactions
- 🎪 **Staggered Card Entrance** - Sequential card animations
- 📊 **Live Status Indicators** - Pulsing, rotating, scaling icons
- 🌈 **Themed Card Backgrounds** - Color-coded sections
- 🖱️ **Hover Elevations** - Shadow + lift effects
- 🔄 **Loading States** - Skeleton animations
- 😊 **State Feedback** - Success/error animations

### Animation Presets
```tsx
// Available animations
fadeIn, fadeInUp, fadeInDown         // Fade effects
scaleIn, scaleInHover               // Scale transformations
slideInLeft, slideInRight           // Slide transitions
staggerContainer, staggerItem       // Sequential animations
buttonHover, cardHover              // Interactive states
pulse, bounce                       // Attention-grabbing
skeletonPulse                      // Loading indicators
checkmark, errorShake               // Status feedback
```

### Performance Features
- ⚡ **GPU Acceleration** - Hardware-accelerated transforms
- 🎯 **Intersection Observer** - Viewport-triggered animations
- 🔄 **Animation Controls** - Programmatic animation control
- 📦 **Tree Shaking** - Minimal bundle size impact
- ♿ **Reduced Motion** - Respects user preferences
- 🌓 **Dark Mode** - Theme-aware animations

### Using Animations in Components
```tsx
import { motion } from 'framer-motion';
import { animations } from '@/lib/animations';

export function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.05 }}
      className="my-component"
    >
      Animated Content
    </motion.div>
  );
}
```

### Animation Best Practices
- 🎯 **Purpose-Driven** - Every animation serves UX purpose
- ⚡ **Performance-First** - GPU-accelerated, minimal JS
- ♿ **Accessible** - Respects motion preferences
- 📱 **Mobile-Optimized** - Touch-friendly, performant
- 🎨 **Design-System** - Consistent timing and easing
- 🔄 **Reusable** - Component-based animation system

## 🔧 Development

### Code Quality
```bash
# Lint code
npm run lint

# Type check
npm run type-check

# Format code (with Prettier if added)
npm run format
```

### Architecture Overview
```
📁 src/
├── app/               # Next.js App Router
│   ├── (auth)/        # Authentication routes
│   ├── dashboard/     # Protected dashboard routes
│   ├── api/           # API routes (future)
│   └── layout.tsx     # Root layout with providers
├── components/        # Reusable UI components
│   ├── ui/           # Atomic design system
│   ├── forms/        # Form components
│   └── dashboard/    # Dashboard-specific components
├── hooks/            # Custom React hooks
│   ├── use-auth.ts   # Authentication logic
│   └── use-service-worker.ts # PWA logic
├── lib/              # Utilities & configurations
│   ├── api-client.ts # HTTP client
│   ├── utils.ts      # Helper functions
│   └── validations.ts # Form schemas
└── types/            # TypeScript definitions
```

### Component Guidelines
- **Atomic Design**: atoms → molecules → organisms
- **Tailwind Variants**: Consistent styling with `class-variance-authority`
- **TypeScript Strict**: Full type safety enforced
- **Accessibility**: ARIA labels, keyboard navigation
- **Responsive**: Mobile-first approach

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Other Platforms
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables
Ensure these are set in your deployment platform:
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_APP_ENV=production
```

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow TypeScript strict mode
- Write tests for new features
- Update documentation
- Ensure responsive design
- Test PWA functionality

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🏆 Built By

- **Next.js 15** with App Router for modern React development
- **TypeScript** for production-grade type safety
- **Tailwind CSS 4** for efficient styling
- **Progressive Web App** technology for native app experience
- **Jest + Testing Library** for comprehensive testing
