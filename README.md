# 🥷 Coding Ninjas — Landing Page Clone

A high-fidelity, pixel-perfect clone of the [Coding Ninjas](https://www.codingninjas.com) landing page, built with **React 19**, **Vite**, and **Tailwind CSS v4**.

---

## 🚀 Live Preview

> Run locally with `npm run dev` → open [http://localhost:5173](http://localhost:5173)

---

## ✨ Features

| Section | Description |
|---|---|
| 🔝 **Navbar** | Sticky top navbar with hover mega-dropdowns for "For working professionals" & "For College Students" |
| 🎯 **Hero** | Full-screen hero with headline, course finder form, and stats |
| 📚 **Course Offerings** | Tabbed course cards section |
| 🏆 **Why Us** | Comparison table — Coding Ninjas advantage |
| 💬 **Testimonials** | Student testimonial carousel |
| 🎓 **Learning Model** | Step-by-step learning model section |
| 📰 **Press** | Press mentions / media coverage |
| 🔐 **Login Modal** | Slide-in login panel with Google, Naukri OAuth + Email OTP flow |
| 📌 **Sticky Bar** | Bottom sticky CTA bar |
| 🦶 **Footer** | Full footer with links, social media, and payment options |

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI framework |
| [Vite](https://vitejs.dev) | 8 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | 12 | Animations |
| [Lucide React](https://lucide.dev) | 1.7 | Icon library |

---

## 📁 Project Structure

```
internship/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky navbar with hover mega-dropdowns
│   │   ├── Hero.jsx          # Hero section with course finder
│   │   ├── CourseOfferings.jsx
│   │   ├── WhyUs.jsx         # Comparison / advantage table
│   │   ├── Testimonials.jsx  # Student testimonials carousel
│   │   ├── LearningModel.jsx
│   │   ├── Press.jsx
│   │   ├── LoginModal.jsx    # Slide-in login panel with OTP flow
│   │   ├── StickyBar.jsx
│   │   ├── Footer.jsx
│   │   ├── Stats.jsx
│   │   ├── Faculty.jsx
│   │   └── HiringPartners.jsx
│   ├── App.jsx               # Root component
│   ├── App.css
│   ├── index.css             # Global styles
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
├── eslint.config.js
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd internship

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be live at **http://localhost:5173**

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 🔐 Login Modal Flow

1. Click **Login** in the navbar
2. Choose **Google** or **Naukri** OAuth (UI only), or enter your email
3. Click **Continue** → OTP screen with 6-digit input boxes
4. Enter OTP → **Verify & Login**

> ⚠️ This is a UI clone. No real authentication is implemented.

---

## 🖥️ Navbar Mega-Dropdown

Hover over **"For working professionals"** or **"For College Students"** to see:
- A **domain sidebar** (Data Analytics, Generative AI, Software Development, etc.)
- **IIT Certification** course cards with partner logos
- **Job Bootcamp** listings from Coding Ninjas

---

---

## 🙏 Acknowledgements

- Original design by [Coding Ninjas](https://www.codingninjas.com) — this is a UI clone for educational/internship purposes only.
- Icons by [Lucide](https://lucide.dev)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

## 📄 License

This project is for **educational purposes only**. All design credits go to Coding Ninjas.
