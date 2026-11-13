# Aryasmruti Das — Portfolio

A premium, futuristic developer portfolio built with React, Vite, Tailwind CSS v4, and Framer Motion.

## 🚀 Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

---

## 📁 Project Structure

```
src/
  components/
    Navbar.jsx        — Fixed navigation with active section detection
    Hero.jsx          — Hero section with oversized typography & animations
    About.jsx         — About me with education, stats & interests
    Projects.jsx      — 7 project cards with expand/collapse details
    Skills.jsx        — Technical skills organized by category
    Experience.jsx    — Education timeline + certifications
    Beyond.jsx        — Beyond the code section
    Contact.jsx       — Contact form + social links
    Footer.jsx        — Minimal footer
    CustomCursor.jsx  — Custom red cursor (desktop only)

  data/
    personal.js       — Personal info, socials, stats (EDIT THIS)
    projects.js       — All projects with details (EDIT THIS)
    skills.js         — Tech stack categories (EDIT THIS)
    experience.js     — Education, certifications, experience (EDIT THIS)
```

---

## 🛠️ Installation & Development

```bash
# Clone the repository
git clone https://github.com/aryasmruti/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The dev server runs at `http://localhost:5173`

---

## 🏗️ Production Build

```bash
npm run build
npm run preview
```

---

## 🌐 Vercel Deployment

### Option 1: GitHub Integration (Recommended)
1. Push to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Click Deploy — Vite is auto-detected

### Option 2: CLI
```bash
npm install -g vercel
vercel --prod
```

---

## 📧 Contact Form Setup (EmailJS)

1. Create account at [emailjs.com](https://www.emailjs.com)
2. Create Email Service + Template
3. Copy `.env.example` to `.env` and fill credentials
4. Update `Contact.jsx` to call `emailjs.send(...)`

---

## ✏️ Customization

| File | What to edit |
|------|-------------|
| `src/data/personal.js` | Name, bio, socials, stats |
| `src/data/projects.js` | Add projects, update status as you build |
| `src/data/skills.js` | Add/remove technologies |
| `src/data/experience.js` | CGPA, certifications, internships |

### Add Profile Photo
1. Place photo at `src/assets/profile.jpg`
2. Replace `<ProfileImage />` in `Hero.jsx` and `About.jsx` with `<img src={profilePhoto} alt="Aryasmruti Das" />`

---

## 🎨 Design Tokens

| Token | Value |
|-------|-------|
| Background | `#080808` |
| Accent | `#FF3030` |
| Primary Text | `#F5F5F5` |
| Secondary Text | `#999999` |
| Borders | `#292929` |

---

*Designed & Developed by Aryasmruti Das*
