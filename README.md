# Portfolio Website

A modern, responsive full-stack developer portfolio built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🌙 Dark mode support
- ⚡ Fast performance with Next.js 14
- 🎯 SEO optimized
- 💼 Professional sections:
  - Hero/Introduction
  - About Me
  - Skills & Tech Stack
  - Projects Showcase
  - Work Experience Timeline
  - Contact Form

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** React Icons
- **Animations:** Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository or navigate to the project folder

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
Portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   └── Skills.tsx
├── public/
├── .github/
│   └── copilot-instructions.md
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`components/Hero.tsx`):
   - Your name
   - Social media links (GitHub, LinkedIn, Twitter, Email)

2. **About Section** (`components/About.tsx`):
   - Your photo/image
   - Bio and description
   - Statistics (years of experience, projects, etc.)

3. **Skills** (`components/Skills.tsx`):
   - Add/remove technologies
   - Update skill categories

4. **Projects** (`components/Projects.tsx`):
   - Add your actual projects
   - Update project images
   - Add GitHub and demo links

5. **Experience** (`components/Experience.tsx`):
   - Update work history
   - Add achievements

6. **Contact** (`components/Contact.tsx`):
   - Update contact information
   - Configure form submission (currently simulated)

7. **Metadata** (`app/layout.tsx`):
   - Update SEO information
   - Add your name and description

### Styling

- Tailwind configuration: `tailwind.config.ts`
- Global styles: `app/globals.css`
- Color scheme can be customized in the Tailwind config

## Build for Production

```bash
npm run build
npm start
```

## Deployment

This project can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS**
- Any hosting service that supports Next.js

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is open source and available under the MIT License.

## Contact

Feel free to reach out if you have any questions!

- Email: your.email@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourusername)
- GitHub: [Your GitHub](https://github.com/yourusername)
