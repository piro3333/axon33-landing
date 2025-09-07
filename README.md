# ranvr Landing Page

A modern, responsive landing page for ranvr - the secure bridge between AI and healthcare systems.

## Features

- **Modern Design**: Clean, professional design with dark theme and gradient accents
- **Responsive**: Fully responsive design that works on all devices
- **Animations**: Smooth animations powered by Framer Motion
- **Performance**: Built with Next.js 14 and optimized for speed
- **Accessibility**: Semantic HTML and proper ARIA labels

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
ranvr-landing/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main ranvr landing page component
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Sections

The landing page includes the following sections:

1. **Navigation**: Sticky header with logo and navigation links
2. **Hero**: Main headline with call-to-action buttons
3. **Logo Marquee**: Trusted by section with partner logos
4. **Value Props**: Three key value propositions
5. **Bridge Diagram**: Visual representation of the ranvr architecture
6. **Feature Grid**: Detailed feature descriptions
7. **How It Works**: Step-by-step process explanation
8. **Pricing**: Three-tier pricing structure
9. **CTA**: Email signup form for early access
10. **Footer**: Links and company information

## Customization

- **Colors**: Modify the color scheme in `tailwind.config.js`
- **Content**: Update text content directly in `app/page.tsx`
- **Animations**: Adjust Framer Motion animations in component definitions
- **Layout**: Modify responsive breakpoints and spacing as needed

## Deployment

The site is ready to deploy to Vercel, Netlify, or any other hosting platform that supports Next.js.

For Vercel deployment:
```bash
npm run build
```

## License

This project is proprietary to ranvr, Inc.
