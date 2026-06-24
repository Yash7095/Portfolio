# Yash Gupta — Developer Portfolio

A modern, dark futuristic developer portfolio built with React.js, Vite, Tailwind CSS, React Three Fiber, and Framer Motion.

## Tech Stack

- **React 18** + **Vite 5** — Fast development and build
- **Tailwind CSS 3** — Utility-first styling
- **React Three Fiber** + **Three.js** — 3D hero scene with rotating wireframe cages, orbit rings, and floating tech orbs
- **Framer Motion** — Smooth animations and page transitions
- **React Intersection Observer** — Scroll-triggered animations
- **Lenis** — Smooth scroll

## Features

- Animated loading screen with terminal-style progress
- Custom cursor with smooth lag effect
- 3D hero section with rotating wireframe geometry, orbit rings, and tech orbs
- Typing animation with multiple roles
- Glassmorphism cards with hover glow effects
- Animated counters and skill bars on scroll
- Interactive project cards with modal detail view
- Career timeline in Experience section (Alphasoft Technologies → Faspi Enterprises)
- Contact form with EmailJS integration
- Developer terminal footer
- Fully responsive (mobile, tablet, desktop)
- Dark futuristic theme (navy + cyan + purple neon)

## Projects

| # | Project | Stack |
|---|---------|-------|
| 01 | **ChitChatz** — Real-time chat app | React, Node, Express, MongoDB, Socket.IO, JWT |
| 02 | **Travel Booking Platform** — Trip & reservation management | React, Node, Express, MongoDB, PostgreSQL |
| 03 | **Transport Management System** — Route planning & vehicle tracking | React, Node, Express, PostgreSQL, RBAC |
| 04 | **School Management ERP** — Full school administration suite | React, .NET MVC, MySQL |

## Project Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   └── Yash_Gupta_Resume.pdf
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx        # Sticky nav with active section detection
    │   ├── LoadingScreen.jsx # Terminal-style loading with progress bar
    │   ├── CustomCursor.jsx  # Custom cursor with lag effect
    │   ├── SplitText.jsx     # Word-reveal animation component
    │   └── Footer.jsx        # Developer terminal footer
    ├── sections/
    │   ├── Hero.jsx          # 3D R3F scene + hero content
    │   ├── About.jsx         # About + stats + highlights
    │   ├── Skills.jsx        # Skill bars + tech badge cloud
    │   ├── Projects.jsx      # Project cards + modal details
    │   ├── Experience.jsx    # Career timeline + responsibilities
    │   └── Contact.jsx       # Contact info + EmailJS form
    ├── hooks/
    │   ├── useScrollAnimation.js
    │   └── useMousePosition.js
    └── utils/
        └── animations.js
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Contact Form (EmailJS)

The contact form uses EmailJS. To configure it:

1. Create an account at [emailjs.com](https://emailjs.com)
2. In `src/sections/Contact.jsx`, replace the service/template/public key placeholders with your own credentials.

## Customization

To use this as a template, update these files with your details:

- **`src/sections/Hero.jsx`** — Name, role, description, social links
- **`src/sections/About.jsx`** — Bio text, stats, highlights
- **`src/sections/Skills.jsx`** — Skills and proficiency levels
- **`src/sections/Projects.jsx`** — Project data array
- **`src/sections/Experience.jsx`** — Work history and timeline
- **`src/sections/Contact.jsx`** — Email, GitHub, LinkedIn links
- **`src/components/Footer.jsx`** — Social links and email
- **`src/components/Navbar.jsx`** — Email in Hire Me button
- **`index.html`** — Meta description, title, keywords

## Theme Colors

Primary: `#06b6d4` (cyan) · Secondary: `#8b5cf6` (purple) · Configured in `tailwind.config.js` and `src/index.css`.

## Dependencies

```
react                        ^18.3.1
react-dom                    ^18.3.1
@react-three/fiber           ^8.17.5
@react-three/drei            ^9.109.2
@react-three/postprocessing  ^2.16.2
three                        ^0.167.1
framer-motion                ^11.3.28
lenis                        ^1.1.13
react-intersection-observer  ^9.13.1
@emailjs/browser             ^4.3.3
```

## License

MIT — feel free to use and adapt.
