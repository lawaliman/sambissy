# Sambissy Energy - Solar Power for Rural Nigeria

A modern, mobile-first React website for Sambissy Energy Limited, a renewable energy company powering rural homes with solar energy in Nigeria.

## 🚀 Tech Stack

- **React 19** + **Vite 7** - Modern React development
- **Bootstrap 5** - Responsive UI framework
- **GSAP** - Advanced scroll animations
- **Framer Motion** - Smooth page transitions
- **React Router** - Multi-page navigation
- **PWA Ready** - Offline support with service worker

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design

- **Color Palette:**
  - Sun: `#FF9500`
  - Green: `#2D5016`
  - Blue: `#0077BE`
  - Sand: `#F5F5DC`
  - Earth: `#3D2B1F`

- **Fonts:** Inter (body) + Playfair Display (headings)

## 📁 Project Structure

```
sambissy-energy/
├── public/
│   └── assets/          # Video, images, logo
├── src/
│   ├── components/       # Reusable components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Problem.jsx
│   │   ├── Solutions.jsx
│   │   ├── Impact.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Impact.jsx
│   │   └── Contact.jsx
│   ├── App.jsx          # Main app with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── includes/
│   └── header.php       # PHP header include
├── process.php          # Contact form handler
├── manifest.json        # PWA manifest
└── sw.js                # Service worker
```

## 🔧 Configuration

### Contact Form

Update the email address in `process.php`:

```php
$to = 'your@email.com'; // Change this to your email
```

### Video Background

Replace the placeholder video URL in `src/components/Hero.jsx`:

```jsx
<source src="https://res.cloudinary.com/dxxx/video/upload/v1234567890/solar-village.mp4" type="video/mp4" />
```

## 📱 Features

- ✅ Full-screen video hero with GSAP animations
- ✅ Sticky navbar with mobile menu
- ✅ Smooth page transitions with Framer Motion
- ✅ Scroll-triggered animations with GSAP
- ✅ Responsive design (mobile-first)
- ✅ PWA support (offline-ready)
- ✅ Contact form with PHP backend
- ✅ WhatsApp integration
- ✅ SEO optimized

## 🌐 Deployment

### Vercel/Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Configure PHP backend separately (or use serverless functions)

### Traditional Hosting

1. Build: `npm run build`
2. Upload `dist` folder contents to your server
3. Ensure `process.php` is in the root directory
4. Configure PHP mail settings on your server

## 📞 Contact Information

- **Address:** Suite F01, Pathfield Mall, 4th Avenue, Gwarinpa, Abuja
- **Phone:** +234 809 525 5056 | +234 816 142 3829
- **WhatsApp:** [wa.me/2348095255056](https://wa.me/2348095255056)

## 📝 License

© 2024 Sambissy Energy Limited. All rights reserved.
