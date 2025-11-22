# 🎨 Assets Needed for Sambissy Energy Website

## ✅ **What's Already Built**

Your website foundation is complete with:
- ✅ Full React + Vite setup
- ✅ All components (Hero, Problem, Solutions, Impact, CTA, Footer)
- ✅ Routing and navigation
- ✅ GSAP animations
- ✅ Framer Motion transitions
- ✅ PWA support
- ✅ PHP contact form backend
- ✅ Responsive design

---

## 📦 **Assets You Need to Provide**

### 🎬 **1. Hero Video (HIGH PRIORITY)**

**Location:** `public/assets/hero-video.mp4`

**Requirements:**
- **Format:** MP4 (H.264 codec recommended)
- **Resolution:** 1920x1080 (Full HD) or 4K
- **Duration:** 10-30 seconds (looping)
- **Content:** 
  - Rural Nigerian village with solar panels
  - Families using solar-powered lights
  - Children studying under solar lights
  - Sunrise/sunset over Nigerian landscape
  - Solar installation process
- **File Size:** Keep under 10MB for web (compress if needed)
- **Current Placeholder:** `https://res.cloudinary.com/dxxx/video/upload/v1234567890/solar-village.mp4`

**Where to Get:**
- Film your own footage in rural Nigeria
- Use stock video from:
  - Pexels (free): https://www.pexels.com/search/solar%20energy/
  - Pixabay (free): https://pixabay.com/videos/search/solar/
  - Shutterstock (paid): https://www.shutterstock.com/video/search/solar-nigeria

**Update in:** `src/components/Hero.jsx` (line with video source)

---

### 🖼️ **2. Logo (HIGH PRIORITY)**

**Location:** `public/assets/logo.png`

**Requirements:**
- **Format:** PNG with transparent background
- **Size:** 
  - Main logo: 200x60px (or proportional)
  - Favicon: 32x32px, 64x64px, 128x128px
- **Style:** 
  - Should work on both light and dark backgrounds
  - Include "Sambissy Energy" text or icon
  - Solar/sun theme preferred
- **Color:** Should complement Solar Gold (#F7B500)

**Where to Get:**
- Hire a designer on Fiverr/Upwork
- Use Canva Pro to create
- Commission a local Nigerian designer

**Update in:**
- `src/components/Header.jsx` (navbar brand)
- `index.html` (favicon)
- `manifest.json` (PWA icons)

---

### 📸 **3. Impact Section Photos (MEDIUM PRIORITY)**

**Location:** `public/assets/impact/`

**Files Needed:**
- `family-solar-home.jpg` - Family using solar at home
- `children-studying.jpg` - Children studying with solar lights
- `solar-installation.jpg` - Solar panel installation
- `rural-village.jpg` - Rural Nigerian village
- `solar-panels-field.jpg` - Solar panels in field

**Requirements:**
- **Format:** JPG or WebP
- **Resolution:** 1200x800px minimum
- **File Size:** Optimized (under 500KB each)
- **Content:** Real photos from your projects (best) or stock photos

**Where to Get:**
- Take photos during your installations
- Use free stock photos:
  - Unsplash: https://unsplash.com/s/photos/solar-energy-africa
  - Pexels: https://www.pexels.com/search/solar%20africa/

**Update in:** `src/components/Impact.jsx` and `src/pages/Impact.jsx`

---

### 🎨 **4. Service/Product Images (MEDIUM PRIORITY)**

**Location:** `public/assets/services/`

**Files Needed:**
- `solar-home-system.jpg` - Individual home solar kit
- `mini-grid.jpg` - Community mini-grid installation
- `solar-water-pump.jpg` - Solar irrigation system
- `commercial-solar.jpg` - Commercial installation

**Requirements:**
- **Format:** JPG or WebP
- **Resolution:** 800x600px
- **File Size:** Under 300KB each
- **Content:** Your actual products/services

**Update in:** `src/components/Solutions.jsx` and `src/pages/Services.jsx`

---

### 👥 **5. Testimonial Photos (OPTIONAL)**

**Location:** `public/assets/testimonials/`

**Files Needed:**
- Customer photos (with permission)
- Community leader photos
- Before/after photos

**Requirements:**
- **Format:** JPG
- **Resolution:** 400x400px (square)
- **File Size:** Under 200KB each

**Update in:** `src/pages/Impact.jsx` (testimonials section)

---

### 📄 **6. Company Documents (OPTIONAL)**

**Location:** `public/assets/docs/`

**Files Needed:**
- Company registration certificate
- Certifications (if any)
- Awards/recognition
- Case studies (PDF)

**Format:** PDF or JPG

---

## 🔧 **Configuration Updates Needed**

### 📧 **1. Contact Form Email**

**File:** `process.php`

**Update Line 30:**
```php
$to = 'your@email.com'; // CHANGE THIS TO YOUR EMAIL
```

**Options:**
- Use your business email
- Set up email forwarding
- Use a service like SendGrid/Mailgun for better deliverability

---

### 📱 **2. WhatsApp Number**

**Already configured:** `+234 809 525 5056`

**Files to check:**
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`

**Update if needed:** Search for `wa.me/2348095255056`

---

### 🌐 **3. Social Media Links (OPTIONAL)**

**Add to:** `src/components/Footer.jsx`

**Links to add:**
- Facebook page
- Instagram
- LinkedIn
- Twitter/X
- YouTube channel

---

### 📊 **4. Analytics (OPTIONAL)**

**Add Google Analytics:**

1. Get tracking ID from Google Analytics
2. Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🚀 **Quick Start Checklist**

### **Minimum to Launch:**
- [ ] Hero video (or use placeholder temporarily)
- [ ] Logo (or use text logo temporarily)
- [ ] Update email in `process.php`
- [ ] Test contact form
- [ ] Add real phone numbers (if different)

### **Nice to Have:**
- [ ] Impact photos
- [ ] Service/product images
- [ ] Testimonial photos
- [ ] Social media links
- [ ] Google Analytics

---

## 📝 **Content Updates Needed**

### **1. Statistics**
Update real numbers in:
- `src/components/Problem.jsx` (stats counters)
- `src/components/Impact.jsx` (impact numbers)

### **2. Company Info**
Verify all contact info is correct:
- Address: Suite F01, Pathfield Mall, 4th Avenue, Gwarinpa, Abuja
- Phone: +234 809 525 5056 | +234 816 142 3829
- WhatsApp: +234 809 525 5056

### **3. Service Pricing**
Update pricing in:
- `src/pages/Services.jsx`
- Make sure prices are current

---

## 🎬 **Video Production Tips**

If filming your own hero video:

1. **Equipment:**
   - Smartphone (iPhone/Android) in landscape mode
   - Stable surface or tripod
   - Good lighting (morning/evening golden hour)

2. **Shots to Capture:**
   - Wide shot of village with solar panels
   - Close-up of solar panel installation
   - Family using solar lights at night
   - Children studying
   - Sunrise/sunset

3. **Editing:**
   - Use free tools: DaVinci Resolve, CapCut
   - Keep it 10-30 seconds
   - Add subtle fade transitions
   - Export as MP4 (H.264)

---

## 🖼️ **Image Optimization Tools**

Before uploading images:

1. **Compress Images:**
   - TinyPNG: https://tinypng.com/
   - Squoosh: https://squoosh.app/
   - ImageOptim (Mac)

2. **Convert to WebP:**
   - Better compression
   - Supported by modern browsers
   - Use Squoosh or online converters

---

## 📞 **Need Help?**

If you need help with:
- Image optimization
- Video editing
- Logo design
- Content writing

Let me know and I can guide you through it!

---

## ✅ **Next Steps**

1. **Priority 1:** Get hero video and logo
2. **Priority 2:** Update email in `process.php`
3. **Priority 3:** Add impact photos
4. **Priority 4:** Test everything on mobile
5. **Priority 5:** Deploy to hosting

**Your website is 90% complete! Just need these assets to make it perfect! 🚀**

