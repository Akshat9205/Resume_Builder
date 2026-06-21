# HeroResume - Portfolio Resume Builder

A modern, high-fidelity, and fully responsive **Resume Builder** web application built using **React + Vite** and **Vanilla CSS**. Designed for developers, engineers, and professionals to build recruiter-ready resumes in minutes.

Try out different templates, customize fonts and colors, download a high-resolution PDF, or print directly from your browser with built-in styling rules.

## 🚀 Key Features

* **Live Interactive Workspace**: Edit your credentials on the left and see them update instantly on the right.
* **Recruiter-Friendly Templates**: Toggle between three templates:
  1. *Classic Professional*: A formal, centered layout perfect for traditional industries.
  2. *Modern Minimalist*: A clean, sidebar-based layout that distributes content efficiently.
  3. *Creative Tech*: A bold, timeline-based design with custom border accents for engineering roles.
* **Accent Colors & Custom Typography**: Choose from a handpicked palette of professional colors and adjust typography font families (Serif, Sans, Mono) and font sizes (Small, Medium, Large).
* **Double PDF Export Engine**:
  * **Direct Download**: Converts the resume structure to an image canvas and packages it as an instant PDF download using `html2canvas` and `jsPDF`.
  * **High-Fidelity Browser Print**: Invokes `window.print()` using customized print CSS stylesheet `@media print` rules, which hides all web navigation elements and prints a 100% sharp vector resume directly.
* **100% Privacy & Auto-Save**: Your personal information never leaves your browser. All inputs are automatically synchronized and loaded from `localStorage`.
* **Sleek Light/Dark Mode**: Built-in global theme toggler that respects system preference by default and saves your choice in local storage.
* **Rich Glassmorphic Design**: Clean layouts, micro-animations, and smooth transitions for a premium, portfolio-grade user experience.

---

## 🛠️ Tech Stack & Dependencies

* **Core**: React 19, Vite 8, Vanilla CSS
* **Icons**: `lucide-react` for application controls and contact fields
* **PDF Engine**: `html2canvas`, `jspdf`
* **Styling**: Standard custom CSS variables for cross-component theme synchronization. Fully responsive using CSS Grid and Flexbox.

---

## 📂 Project Structure

```text
Resume_Builder/
├── public/
│   └── favicon.svg         # Site brand icon
├── src/
│   ├── assets/             # Brand logos
│   ├── components/         # Reusable presentation parts
│   │   ├── Features.jsx    # Feature descriptions cards
│   │   ├── Footer.jsx      # Footer with mandatory credentials and CTA button
│   │   ├── Hero.jsx        # Landing page section with floating cards
│   │   ├── ResumeForm.jsx  # Editor controls and inputs panel
│   │   └── ResumePreview.jsx # High-fidelity, multi-template visualizer
│   ├── hooks/
│   │   └── useLocalStorage.js # Custom state hook for auto-save sync
│   ├── utils/
│   │   └── pdfGenerator.js # Canvas-to-PDF export utility
│   ├── App.jsx             # Main container combining workspace elements
│   ├── index.css           # Global vanilla design stylesheet
│   └── main.jsx            # React root mount script
├── index.html              # Core HTML structure
├── package.json            # NPM dependencies
└── vite.config.js          # Vite config
```

---

## 🏁 Step-by-Step Run Instructions

Follow these steps to run the project locally on your machine:

### 1. Clone & Navigate to Folder
Ensure you are in the project folder `Resume_Builder`.

### 2. Install Dependencies
Run the command below in your terminal to install React, Vite, and development tools:
```bash
npm install
```

### 3. Start Development Server
Launch the local development environment:
```bash
npm run dev
```
Vite will startup instantly. Open your browser and navigate to the displayed URL (typically `http://localhost:5173/`).

### 4. Build for Production
To bundle and compile the project into optimized static assets (ready for deployment):
```bash
npm run build
```

---

## ⚡ Deployment to Vercel

The application is pre-configured to be deployed directly on **Vercel** without any code changes:

1. **GitHub Connection**: Push your code to a GitHub repository.
2. **Import Project**: Go to Vercel, click **Add New Project**, and select your repository.
3. **Configure Project**: Vercel will automatically detect the **Vite + React** framework preset.
4. **Deploy**: Leave all other settings as default and click **Deploy**. Vercel will build the codebase and serve your application on a live secure URL.

---

## 📝 Trial Task Specifications

This application includes specific elements requested for the trial task:
* **Digital Heroes CTA**: A button in the footer with the exact text `"Built for Digital Heroes"`. Clicking it opens `https://digitalheroesco.com` in a new tab.
* **Developer Details**: The developer's credentials are clearly displayed in the footer:
  * **Name**: Akshat Agarwal
  * **Email**: akshat.agarwal@example.com
