# BlindSpot Landing Page

A beautiful, modern landing page for BlindSpot built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🌓 **Dark/Light Mode** - Smooth theme switching
- 🎨 **Framer Motion Animations** - Buttery smooth interactions
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Optimized Performance** - Lightning fast with Next.js 14
- 🎯 **SEO Ready** - Meta tags and semantic HTML
- 🔥 **Modern Design** - Inspired by top SaaS products
- ♿ **Accessible** - WCAG compliant

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Clone or create the project
mkdir blindspot-web
cd blindspot-web

# Copy all the files from the outputs to your project:
# - blindspot-landing-page.tsx → app/page.tsx
# - tailwind.config.ts
# - globals.css → app/globals.css
# - package.json

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
blindspot-web/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page (main component)
│   └── globals.css         # Global styles
├── public/
│   └── logo.png            # Your logo here
├── tailwind.config.ts      # Tailwind configuration
├── package.json            # Dependencies
└── next.config.js          # Next.js config
```

## 🎨 Customization

### 1. Add Your Logo

Replace the placeholder logo in the navigation:

```tsx
// In page.tsx, find:
<div className="w-8 h-8 bg-gradient-to-br from-lime-400 to-green-500 rounded-lg" />

// Replace with:
<Image src="/logo.png" alt="BlindSpot" width={32} height={32} />
```

### 2. Update Download Links

Update the download links in the Download Section:

```tsx
{
  platform: 'macOS',
  downloadLink: 'https://github.com/yourusername/blindspot/releases/download/v0.1.0/BlindSpot-macOS.dmg',
  // ...
}
```

### 3. Update GitHub Links

Replace all instances of `yourusername/blindspot` with your actual GitHub repo:

```tsx
href="https://github.com/YOURUSERNAME/blindspot"
```

### 4. Customize Colors

The theme uses lime/green as the primary color. To change:

```typescript
// In tailwind.config.ts, modify:
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0fdf4',
        // ... your color scale
      }
    }
  }
}
```

Or simply find/replace `lime-400` with your preferred color throughout the component.

## 🎯 Sections Overview

1. **Top Banner** - "Not backed by Y Combinator" message
2. **Navigation** - Sticky nav with theme toggle
3. **Hero** - Main headline with CTA buttons
4. **Trust Indicators** - Show target audiences
5. **Features** - 6 key features with icons
6. **How It Works** - 3-step process
7. **Download** - Platform-specific download buttons
8. **FAQ** - Expandable Q&A
9. **CTA** - Final conversion push
10. **Footer** - Links and copyright

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel
```

### Other Platforms

The site is a standard Next.js app and can be deployed to:
- Netlify
- Cloudflare Pages
- AWS Amplify
- Any platform supporting Next.js

## 📝 Environment Variables

Create a `.env.local` file:

```bash
# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# GitHub API (for star count, optional)
GITHUB_TOKEN=your-github-token
```

## 🎬 Animations

The page uses Framer Motion for animations:

- **Fade in on scroll** - All sections
- **Stagger animations** - Feature cards
- **Hover effects** - Buttons and cards
- **Smooth transitions** - Theme switching

To modify animations, edit the `motion.*` components and their props:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Development Tips

### Hot Reload
Changes to the component will auto-reload in development.

### TypeScript
Enable strict mode in `tsconfig.json` for better type safety.

### Performance
- Images are optimized automatically by Next.js
- Use `next/image` for all images
- Lazy load heavy components with `dynamic()`

### Accessibility
- All interactive elements have proper ARIA labels
- Keyboard navigation works throughout
- Color contrast meets WCAG AA standards

## 🐛 Troubleshooting

**Dark mode not working?**
- Check that `darkMode: 'class'` is in `tailwind.config.ts`
- Ensure the theme toggle is updating the `<html>` class

**Animations not smooth?**
- Check that `framer-motion` is installed
- Ensure you're not blocking the main thread

**Build errors?**
- Run `pnpm install` to ensure all deps are installed
- Clear `.next` folder: `rm -rf .next`

## 📄 License

This landing page is part of the BlindSpot project and follows the same MIT license.

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repo
2. Create a feature branch
3. Submit a pull request

## 📧 Support

- GitHub Issues: [Report a bug](https://github.com/lcc33/blindspot/issues)
- Discussions: [Ask questions](https://github.com/lcc33/blindspot/discussions)

---

**Built by Kindra**