# L Mekha - Portfolio Website

A modern, animated portfolio website built for showcasing leadership experience and technical skills for Google APM applications.

## 🚀 Live Demo

The portfolio is currently running on: **http://localhost:5175/**

## 🎯 Project Overview

This portfolio website is specifically designed to highlight:

- **Leadership Experience**: Vice Chairperson roles, co-founding initiatives, and team management
- **Technical Excellence**: Full-stack development projects with measurable impact
- **Product Management Skills**: Business case competitions, product development, and strategic thinking
- **Innovation & Impact**: 500+ coding problems solved, automation projects, and community building

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for modern, responsive styling
- **Framer Motion** for smooth animations and transitions
- **Lucide React** for beautiful, consistent icons

### Animations & Effects
- Scroll-triggered animations with Intersection Observer
- Mouse follower effect for enhanced interactivity
- Smooth scroll progress bar
- GSAP-ready for advanced animations
- Dark/Light mode toggle with smooth transitions

### Development Tools
- **Vite** for fast development and building
- **PostCSS** for CSS processing
- **ESLint** for code quality
- **TypeScript** for enhanced developer experience

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/           # React components
│   │   ├── Header.tsx       # Navigation with smooth scrolling
│   │   ├── Hero.tsx         # Landing section with animations
│   │   ├── About.tsx        # Personal introduction and skills
│   │   ├── Experience.tsx   # Professional experience timeline
│   │   ├── Projects.tsx     # Featured projects showcase
│   │   ├── Education.tsx    # Academic background
│   │   ├── Achievements.tsx # Awards and recognition
│   │   ├── Leadership.tsx   # Leadership roles and impact
│   │   ├── Contact.tsx      # Contact form and information
│   │   ├── Footer.tsx       # Site footer
│   │   ├── MouseFollower.tsx     # Interactive mouse effect
│   │   └── ScrollProgressBar.tsx # Page scroll indicator
│   ├── contexts/            # React contexts
│   │   └── ThemeContext.tsx # Dark/Light mode management
│   ├── data/               # Portfolio data
│   │   └── portfolioData.ts # All personal and professional data
│   └── App.tsx             # Main application component
├── public/                 # Static assets
└── .github/               # GitHub configuration
    └── copilot-instructions.md
```

## 🎨 Key Features

### 🌟 Modern Design
- **Responsive Layout**: Optimized for all screen sizes
- **Dark/Light Mode**: Automatic system preference detection with manual toggle
- **Glass Morphism**: Modern frosted glass effects
- **Gradient Text**: Eye-catching gradient text effects

### ⚡ Performance
- **Fast Loading**: Optimized with Vite for quick development and production builds
- **Smooth Animations**: 60fps animations with proper performance considerations
- **Code Splitting**: Optimized bundle size with lazy loading

### 🎯 Google APM Focus
- **Leadership Emphasis**: Dedicated section highlighting management experience
- **Impact Metrics**: Quantified achievements and results
- **Technical Depth**: Detailed project descriptions with technologies used
- **Business Acumen**: Competition wins and strategic thinking examples

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## 📊 Portfolio Highlights

### Leadership Impact
- **200+ Students** engaged through technical sessions and workshops
- **4+ Leadership Roles** across different organizations
- **Co-founded** NSDC Student Chapter with IBM partnerships
- **40% Reduction** in manual reporting through automation initiatives

### Technical Achievements
- **500+ Problems** solved across LeetCode, GFG, HackerRank
- **CGPA 9.2** in Computer Science Engineering
- **30% Increase** in user engagement through React-based solutions
- **80% Time Reduction** in report generation through node-cron automation

### Recognition
- **UN Millennium Fellowship 2022** for SDG commitment
- **AnitaB.org Scholarship** for diversity and inclusion efforts
- **First Prize** in business case-study competition
- **Third Prize** in product development competition

## 🎯 Google APM Readiness

This portfolio demonstrates key qualifications for Google APM:

### Technical Foundation
- Strong programming skills (500+ problems solved)
- Full-stack development experience
- Modern web technologies proficiency
- Performance optimization experience

### Leadership Experience
- Team management and recruitment
- Cross-functional collaboration
- Community building and partnerships
- Event organization and execution

### Product Thinking
- User engagement optimization (30% improvement)
- Data-driven decision making
- Process automation and efficiency
- Stakeholder communication

### Business Impact
- Quantified results across multiple projects
- Competition success in business strategy
- Cost reduction through technical solutions
- User experience improvements

## 🛡️ Code Quality

- **TypeScript** for type safety and better developer experience
- **ESLint** for consistent code style and best practices
- **Responsive Design** for cross-device compatibility
- **Accessibility** considerations for inclusive design

## 📞 Contact

**L Mekha**
- **Email**: mekhalnair@gmail.com
- **Phone**: +91 9995460475
- **LinkedIn**: [linkedin.com/in/mekha-l](https://linkedin.com/in/mekha-l)
- **GitHub**: [github.com/Mekhadev2025](https://github.com/Mekhadev2025)
- **LeetCode**: [leetcode.com/u/mekhsss](https://leetcode.com/u/mekhsss)

## 📝 License

This project is created for portfolio purposes. All rights reserved.

---

**Built with ❤️ for Google APM applications**

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
#   M e k h a D e v  
 