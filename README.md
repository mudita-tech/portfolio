# Mudita Purohit — Premium Developer Portfolio Website

A modern, responsive, high-performance personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

---

## ✨ Features & Highlights

- **Awwwards-Inspired Design**: Minimal editorial layout, subtle gradients, glassmorphism panels, and clean typography with *Plus Jakarta Sans* & *JetBrains Mono*.
- **Dynamic Dark / Light Theme**: Instant theme toggling with smooth transitions and `localStorage` persistence.
- **Interactive Project Showcase**:
  - Filter by category (*All*, *WordPress*, *Web Apps*, *Mobile*).
  - High-fidelity visual wireframe placeholder mockups for each project domain.
  - Deep-dive Project Details Modal with key highlights and architecture notes.
- **Verified Skills Matrix**:
  - Categorized into *CMS & Website Development*, *Frontend*, *Development & Tools*, and *AI & Productivity*.
  - Verified badges and interactive skill proficiency meters.
- **Experience Timeline**:
  - Highlights active role as WordPress Developer at *Digital Suncity* (October 2025 – Present).
  - Clear breakdown of responsibilities (Divi 4/5, optimization, AI workflows, client solutions).
- **Academic Credentials**:
  - Dedicated cards for *Master of Computer Applications (MCA)* and *Bachelor of Computer Applications (BCA)*.
- **Services Catalog**:
  - 6 core services with deliverables breakdown (WordPress, Divi, WooCommerce, Maintenance, Optimization, Custom Design).
- **Functional Contact Section**:
  - Form validation with honest simulated status message.
  - One-click copy for email with animated toast confirmation.
  - Direct links to LinkedIn & GitHub.
- **Resume Modal & Download**:
  - Interactive on-screen credential summary modal and one-click PDF download trigger.
- **Performance & SEO Ready**:
  - Pre-configured meta tags, OpenGraph preview metadata, semantic HTML, and custom SVG favicon.

---

## 📁 Project Structure

```text
Portfolio/
├── public/
│   ├── favicon.svg             # Custom brand SVG favicon
│   └── resume.pdf              # (Optional) Drop your physical PDF here
├── src/
│   ├── assets/                 # Custom local assets / images
│   ├── components/             # Modular React components
│   │   ├── About.jsx           # Bio, academic degrees (MCA/BCA), pillars
│   │   ├── BackToTop.jsx       # Floating scroll-to-top button
│   │   ├── Contact.jsx         # Contact form, social links, email copy
│   │   ├── Experience.jsx      # Digital Suncity timeline & achievements
│   │   ├── Footer.jsx          # Sub-footer & quick links
│   │   ├── Hero.jsx            # Impactful headline, code IDE terminal widget
│   │   ├── Navbar.jsx          # Sticky glassmorphism header & theme switch
│   │   ├── ProjectModal.jsx    # Deep-dive project breakdown dialog
│   │   ├── ProjectPlaceholder.jsx # Domain-tailored SVG UI mockups
│   │   ├── Projects.jsx        # Project grid & category filters
│   │   ├── ResumeModal.jsx     # On-screen CV viewer & download modal
│   │   └── Services.jsx        # 6 core offerings with deliverables
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark/light mode context with localStorage
│   ├── data/
│   │   └── portfolioData.js    # Central file to update all content & links
│   ├── App.jsx                 # Main layout orchestrator
│   ├── index.css               # Tailwind directives & custom utilities
│   └── main.jsx                # React root bootstrap
├── index.html                  # SEO meta tags, Google Fonts, root DOM
├── package.json                # Project dependencies & build scripts
├── tailwind.config.js          # Custom theme colors, fonts & animations
└── vite.config.js              # Vite bundler configuration
```

---

## 🚀 Running the Project Locally

1. **Navigate to the project directory**:
   ```bash
   cd "C:\Muditas Antigravity\Portfolio"
   ```

2. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

---

## ✏️ How to Customize Your Content

All personal data, projects, skills, and links are kept in a single configuration file:
👉 **[src/data/portfolioData.js](file:///c:/Muditas%20Antigravity/Portfolio/src/data/portfolioData.js)**

### 1. Update Contact & Social Links
Edit the `personalInfo` object:
```javascript
export const personalInfo = {
  name: "Mudita Purohit",
  email: "your.real.email@gmail.com",
  linkedin: "https://linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
  ...
};
```

### 2. Add Project Screenshots
Replace `image: null` in any project object with your real screenshot path (e.g. `/projects/multiplicity.png` placed in `public/projects/`).

### 3. Connect Live Email Delivery
Inside `src/components/Contact.jsx`, you can wire your form to free services like [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com) by adding your endpoint URL to the form submission handler.

### 4. Provide Your Real Resume PDF
Save your actual resume file as `resume.pdf` inside `public/`. The Download Resume button and modal will automatically download it.

---

## 🌐 Deployment Instructions

### Deploy to Vercel (Recommended)
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your repository, choose **Vite** as framework preset, and click **Deploy**.

### Deploy to Netlify
1. Run `npm run build` to generate the `dist` folder.
2. Drag and drop the `dist/` directory into Netlify Drop, or connect via Git.
