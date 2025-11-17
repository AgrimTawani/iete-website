# IETE-ISF DJSCE Website 🚀

A modern, animation-rich Next.js website for the IETE Students' Forum at Dwarkadas J. Sanghvi College of Engineering, Mumbai.

## ✨ Features

- **Modern Tech Stack**: Built with Next.js 16, React, TypeScript, and Tailwind CSS
- **Rich Animations**: Framer Motion animations and Aceternity UI effects
- **Responsive Design**: Mobile-first approach with seamless experience across all devices
- **Electronics Theme**: Circuit-inspired design elements and telecommunication visuals
- **Component Library**: shadcn/ui for consistent, accessible UI components

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React, Tabler Icons

## 📁 Project Structure

```
iete-website/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── contact/           # Contact page
│   │   ├── spark/             # DJ Spark page
│   │   ├── team/              # Team page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Homepage
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── layout/            # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/          # Page sections
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   └── EventsSection.tsx
│   │   └── ui/                # Reusable UI components
│   │       ├── background-gradient-animation.tsx
│   │       ├── vortex.tsx
│   │       ├── floating-dock.tsx
│   │       ├── moving-border.tsx
│   │       ├── bento-grid.tsx
│   │       ├── button.tsx
│   │       └── card.tsx
│   └── lib/
│       └── utils.ts           # Utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 📄 Available Pages

- **Home** (`/`) - Hero section, About, Vision/Mission, Events showcase
- **DJ Spark** (`/spark`) - Information about the national-level project competition
- **Team** (`/team`) - Committee members and faculty advisors
- **Contact** (`/contact`) - Contact information and location map

## 🎨 Key Components

### Layout Components
- **Navbar**: Responsive navigation with mobile menu
- **Footer**: Social links and contact information

### UI Components
- **BackgroundGradientAnimation**: Animated gradient background effect
- **Vortex**: Particle animation effect
- **FloatingDock**: Magnifying dock-style navigation
- **BentoGrid**: Masonry-style grid layout for events
- **MovingBorder**: Animated border effects

### Sections
- **HeroSection**: Animated hero with gradient background
- **AboutSection**: Vision, mission, and features
- **EventsSection**: Events displayed in bento grid layout

## 🎨 Customization

### Colors
Update the color scheme in `src/app/globals.css`

### Content
- Update team members in `src/app/team/page.tsx`
- Modify event information in `src/components/sections/EventsSection.tsx`
- Change contact details in `src/app/contact/page.tsx` and `src/components/layout/Footer.tsx`

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Features to Add

- [ ] Gallery page with lightbox
- [ ] Blog section for technical articles
- [ ] Event registration forms
- [ ] Dark/Light mode toggle with persistence
- [ ] Admin panel for content management
- [ ] Newsletter subscription
- [ ] Past event archives with photos

## 📱 Social Media Links

Current links:
- Facebook: https://www.facebook.com/djsceiete/
- Instagram: https://www.instagram.com/djsce_iete/
- LinkedIn: https://www.linkedin.com/company/djsce-iete/
- YouTube: https://www.youtube.com/channel/UCDpEU0wLvwZQUHCKwKNe8lw

## 📞 Contact

**Email**: djsce.extc2020@gmail.com

**Address**: 
Dwarkadas J. Sanghvi College of Engineering  
Plot No. U-15, J.V.P.D Scheme  
Bhaktivedanta Swami Marg  
Vile Parle (West), Mumbai - 400 056

---

Made with ❤️ by the IETE-ISF team at DJSCE

