# Swagat Kolhe - Professional Portfolio

A modern, responsive portfolio website showcasing 12+ years of software engineering experience, built with Next.js 14, TypeScript, and Tailwind CSS.

**Live:** http://localhost:3000

---

## ✨ Features

- 🎨 **Modern Design** - Clean, professional aesthetic with smooth animations
- 🌗 **Dark Mode** - System preference detection with manual toggle
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ♿ **Accessible** - WCAG AA compliant with keyboard navigation
- 🚀 **Performance** - Optimized fonts, images, and Core Web Vitals
- 🔍 **SEO Optimized** - Comprehensive metadata and Open Graph tags
- 📄 **ATS-Friendly Resume** - Downloadable PDF optimized for applicant tracking systems

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3.4
- **Fonts:** Next/Font (Google Fonts - Archivo & Space Grotesk)
- **Theme:** next-themes (Dark mode support)
- **Image Optimization:** Next.js Image component

---

## 📂 Project Structure

```
Portfolio/
├── app/
│   ├── components/
│   │   ├── Hero.tsx              # Hero section with profile picture
│   │   ├── Experience.tsx        # Work history with expandable details
│   │   ├── Skills.tsx            # Technical expertise with proficiency levels
│   │   ├── Companies.tsx         # Company logos section
│   │   ├── ClientProjects.tsx    # Domain expertise showcase
│   │   ├── Certifications.tsx    # Credentials & education
│   │   ├── Contact.tsx           # Contact information with resume download
│   │   ├── Navigation.tsx        # Sticky navigation with smooth scroll
│   │   ├── Footer.tsx            # Footer with social links
│   │   ├── ThemeProvider.tsx     # Dark mode provider
│   │   └── ThemeToggle.tsx       # Theme switcher
│   ├── globals.css               # Global styles and animations
│   ├── layout.tsx                # Root layout with metadata
│   └── page.tsx                  # Main page assembly
├── public/
│   ├── images/
│   │   ├── profile-pic.jpeg      # Profile picture
│   │   └── logos/                # Company logos (SAP, GlobalLogic)
│   ├── Swagat_Kolhe_Resume.pdf           # Original resume
│   ├── Swagat_Kolhe_Resume_ATS.pdf       # ATS-optimized resume
│   ├── Swagat_Kolhe_Resume_ATS.html      # Resume HTML source
│   └── Swagat_Kolhe_Resume_ATS.md        # Resume markdown
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or 20+ (recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 📋 Portfolio Sections

### 1. Hero Section
- Profile picture with animated rings
- Name and title: **Lead Full Stack Engineer & Architect**
- Specializations: Microservices, Cloud-Native, AI/ML
- Company: SAP Ariba Inc, Plano, TX
- Stats: 12+ years, AWS Certified, 50+ projects

### 2. Professional Experience
- **Expandable accordion design** - Click to view detailed responsibilities
- **SAP Ariba Inc** - Senior Developer (2023-Present)
- **Globallogic Inc** - Lead Software Engineer (2018-2023)
- **Globallogic India** - Associate Consultant (2013-2018)
- All responsibilities rewritten with professional, recruitment-friendly language

### 3. Technical Skills
- **SAP Technologies** 🔷 (CORE) - SAP BTP, HANA, CAP, Fiori/UI5, Ariba
- **Backend Development** ⚙️ (PRIMARY) - Java, Spring Boot, Microservices, APIs
- **AI & Machine Learning** 🤖 (LEARNING) - Python, OpenAI API, LangChain, RAG
- **Frontend Development** 💻 - React, Angular, TypeScript, Next.js
- **Cloud & DevOps** ☁️ - AWS, Docker, Kubernetes, Jenkins
- **Databases & Tools** 🗄️ - PostgreSQL, MongoDB, Oracle, Redis

### 4. Domain Expertise
- **Enterprise Procurement (SAP)** - SAP Business Network, Supply Chain
- **Telecommunications** - Customer platforms, Billing, Real-time processing
- **Automotive** - Connected vehicles, Dealer management, Telematics
- **BFSI** - Banking, Financial Services, Insurance solutions

### 5. Companies Worked
- SAP Ariba Inc (with official logo)
- GlobalLogic Inc (with official logo)

### 6. Certifications & Education
- AWS Certified Solutions Architect - Associate
- Sun Certified Java Programmer (SCJP)
- Post Graduate Diploma in Advanced Computing
- Bachelor of Engineering in Computer Science
- Diploma in Computer Technology

### 7. Contact
- Email: kolhe.swagat@gmail.com
- LinkedIn: linkedin.com/in/swagat-kolhe-63840851
- GitHub: github.com/swagat-kolhe
- Location: Frisco, TX, USA

---

## 🎨 Design System

### Color Palette
- **Primary:** Blue (#2563EB)
- **Accent:** Cyan (#06B6D4)
- **Highlights:** Emerald (Backend), Purple (AI/ML), Blue (SAP)

### Typography
- **Headings:** Archivo (Variable font, 300-700 weights)
- **Body:** Space Grotesk (Variable font, 300-700 weights)

### Animations
- Fade-in effects for initial load
- Slide-up for content sections
- Scale-in for cards
- Hover lift effects (-translate-y)
- Respects `prefers-reduced-motion`

---

## 🔧 Customization

### Update Contact Information
Edit `/app/components/Contact.tsx`:
```tsx
const contactInfo = [
  {
    label: 'Email',
    value: 'your.email@gmail.com',
    href: 'mailto:your.email@gmail.com',
    // ...
  },
  // ... LinkedIn, GitHub, etc.
];
```

### Update Experience
Edit `/app/components/Experience.tsx`:
- Modify the `experiences` array
- Add/edit highlights in the `highlights` array
- Update technologies used

### Modify Skills
Edit `/app/components/Skills.tsx`:
- Update `skillCategories` array
- Adjust proficiency levels (0-100%)
- Add/remove skill categories

### Change Domain Expertise
Edit `/app/components/ClientProjects.tsx`:
- Modify `domainProjects` array
- Update project descriptions and deliverables

---

## 📈 Deployment

### Recommended: Vercel (Free)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign up
3. Import your repository
4. Click "Deploy"
5. Get free domain: `your-name.vercel.app`

### Alternative Options

- **Netlify** - Similar to Vercel, great for static sites
- **GitHub Pages** - Free hosting with GitHub
- **AWS Amplify** - AWS hosting with CI/CD
- **Custom Domain** - Buy from Namecheap/GoDaddy and connect

---

## ♿ Accessibility

- WCAG AA compliant
- Keyboard navigation support
- Screen reader compatible
- Focus visible states on all interactive elements
- Color contrast ratios meet standards
- Semantic HTML structure
- ARIA labels where needed

---

## 📊 Performance

- Next.js Server Components
- Optimized image loading with next/image
- Font optimization with next/font
- Code splitting and lazy loading
- Minimal CSS with Tailwind
- Fast page loads and Core Web Vitals

---

## 📝 License

This project is open source and available for personal use.

---

## 🤝 Contact

**Swagat Kolhe**
- Email: kolhe.swagat@gmail.com
- LinkedIn: [linkedin.com/in/swagat-kolhe-63840851](https://www.linkedin.com/in/swagat-kolhe-63840851/)
- GitHub: [github.com/swagat-kolhe](https://github.com/swagat-kolhe)

---

Built with ❤️ using Next.js 14, TypeScript, and Tailwind CSS
