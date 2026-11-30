# Aurevia Health & Wellness — Premium Clinic Website Showcase

> **Concept Demonstration Project for Smritora Digital Agency**  
> *A high-performance, bespoke medical website engineered for modern private clinics and boutique healthcare practices.*

---

## 🌟 Overview

**Aurevia Health & Wellness** is a production-quality clinic web application designed to demonstrate Smritora's capabilities in creating premium, trustworthy, and human-centered digital experiences for high-end healthcare providers.

Departing from generic, cold hospital templates, Aurevia embraces an editorial aesthetic that pairs **warm off-white foundations (`#FAF8F5`)**, **deep forest green accents (`#133527`)**, **muted sage tones (`#7A9A8B`)**, and **refined typography** to evoke serenity, discretion, and clinical excellence.

---

## 🏛️ Brand & Clinical Positioning

- **Clinic Name:** Aurevia Health & Wellness
- **Positioning:** Modern, trusted, patient-focused outpatient medicine
- **Location:** The Medical Pavilion, Suite 400, 142 Kensington High Street, London W8 7RL
- **Tagline:** *"Where Clinical Excellence Meets Human-Centered Care."*
- **Clinical Pillars:**
  1. **Predictive & Preventative:** Multi-omic baseline profiling to intercept conditions years before symptoms manifest.
  2. **Unhurried Clinical Discovery:** 45-to-90-minute consultations conducted by board-certified consultants.
  3. **Direct-to-Suite Privacy:** Zero public waiting rooms; acoustic isolation; biophilic design.

---

## 📋 Features & Website Architecture

### 1. Navigation & Header
- **Top Utility Bar:** Real-time opening hours indicator, clinic address, direct telephone click-to-call, and Smritora concept banner.
- **Brand Identity:** Custom medical cross emblem and dual-font wordmark.
- **Desktop Navigation:** Interactive dropdown for all 6 medical specialities, service packages, doctor directory, about story, and contact.
- **Mobile Experience:** Fully accessible slide-out drawer with quick-action telephone and WhatsApp buttons.

### 2. Homepage Sections (`/`)
- **Hero Section:** Strong headline, value propositions, key trust badges (zero-waiting, same-day diagnostics, Royal College faculty), and primary booking CTA.
- **Stats Counter:** 15,000+ Consultations, 99.4% Patient Satisfaction, 18+ Specialists, <5 min Average Wait Time.
- **The Aurevia Standard (Intro):** 3 core pillars and photography of private consultation suites.
- **Featured Specialities Grid:** Highlights the 6 core clinical departments with common conditions and procedures.
- **Why Choose Us:** 6 key differentiators (Direct-to-Suite, Unrushed Care, Same-Day Lab Panels, Board-Certified Faculty, Longitudinal Aftercare, Biophilic Architecture).
- **Consultant Physician Showcase:** Profile cards with ratings, qualifications, clinic hours, and direct booking buttons.
- **Patient Care Process:** 4-stage continuum (Thoughtful Discovery &rarr; Precision Diagnostics &rarr; Bespoke Action Plan &rarr; Continuous Wellness).
- **Testimonials:** Patient experiences explicitly flagged as illustrative demonstration content.
- **Interactive Appointment Booking Form:** Embedded directly on the homepage for frictionless inquiry submission.
- **Clinic Location & Opening Hours:** Stylized map card, London Underground transit directions, complimentary valet parking notes, and direct contact buttons.

### 3. Specialities (`/specialities` & `/specialities/[slug]`)
Individual pages with dedicated clinical overviews, conditions treated, procedure breakdowns, lead physician bios, FAQs, and pre-selected booking forms:
- `general-medicine`: Internal medicine, chronic care, executive physicals.
- `dermatology`: Cutaneous oncology, automated mole mapping, laser phototherapy.
- `dental-care`: Guided Biofilm Therapy, 3D smile architecture, biomimetic ceramics.
- `paediatrics`: Well-child developmental milestones, allergy panels, urgent infection screening.
- `womens-health`: Gynaecological ultrasound, bioidentical hormone therapy (BHRT), cervical screening.
- `preventive-health`: Biomarker panels (ApoB, Lp(a)), CIMT vascular ultrasound, longevity roadmaps.

### 4. Consultant Directory (`/doctors`)
- Real-time search by doctor name, medical speciality, or clinical condition.
- Filter pills to isolate specific departments.
- Doctor cards detailing qualifications (e.g. MA Oxon, FRCP, FAAD, MRCOG), years of experience, languages spoken, clinical distinctions, and consultation hours.

### 5. Services & Health Packages (`/services`)
- Transparently structured diagnostic packages:
  - Executive Comprehensive Health Screen (£1,450 &bull; 3.5 Hours)
  - Comprehensive Well-Woman Screen (£1,150 &bull; 2 Hours)
  - Aurevia Longevity & Metabolic Roadmap (£2,250 &bull; Full Day + 12-Month Tracking)
  - Full-Body Digital Mole Mapping Suite (£650 &bull; 75 Mins)
  - Signature Dental Wellness & Smile Studio (£420 &bull; 90 Mins)
  - Annual Family Health Membership (£4,800/yr &bull; Concierge Retainer)

### 6. Interactive Appointment Booking (`/book`)
- **Fields:** Full Name, Phone, Email, Speciality (pre-selectable via query string), Consultant, Date, Time Slot, Visit Type (New Patient, Follow-Up, Second Opinion), and Medical Notes.
- **Validation:** Live validation with contextual error alerts.
- **Loading State:** Simulated async submission with progress indicator.
- **Success Receipt:** Generates a unique reference code (`AUR-2026-XXXX`), appointment summary, concierge next-steps guidance, and calendar `.ics` download.
- **Disclaimer:** Explicit notice highlighting that this is a portfolio demonstration without real medical or billing processing.

### 7. About Clinic (`/about`)
- The Aurevia genesis and founding philosophy.
- Sanctuary architectural design (acoustic shielding, direct-to-suite flow, circadian lighting).
- Clinical governance standards (GMC, Royal Colleges, Caldicott Guardian privacy principles).

### 8. Contact & Clinical Hours (`/contact`)
- Interactive contact form with topic selection.
- Direct click-to-call link (`tel:+442079460912`).
- Direct WhatsApp concierge link (`https://wa.me/447700900123`).
- Google Maps demo link and transit guide.
- Emergency notice and protocol guidance.

---

## 🛠️ Tech Stack & Engineering Standards

- **Framework:** Next.js 15 (App Router, React 19)
- **Language:** TypeScript 5.7 (Strict mode, 100% type safety)
- **Styling:** Tailwind CSS 3.4 with custom color palette (`aurevia-forest`, `aurevia-sage`, `aurevia-warm`, `aurevia-gold`)
- **Icons:** Lucide React
- **SEO & Metadata:**
  - Dynamic page titles and meta descriptions
  - OpenGraph image and card configuration
  - Schema.org JSON-LD `MedicalClinic` structured data
- **Accessibility:** Semantic HTML5, accessible form labels, high-contrast color ratios, keyboard navigability.
- **Performance:** Optimized next/image tags with Unsplash remote patterns, zero horizontal overflow, static site generation (SSG) for all sub-routes.

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js `v18.17+` or `v20+` (tested on Node `v22.20.0`)
- npm `v9+` or `v10+`

### Installation

1. Navigate to the `clinic-demo` directory:
   ```bash
   cd clinic-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) (or the port indicated in your console) to view the website.

---

## 🧪 Quality Verification & Testing

Verify that the project builds and lints with 0 errors:

```bash
# Type check TypeScript files
npm run typecheck

# Run ESLint validation
npm run lint

# Build for production
npm run build

# Start production server
npm run start -p 3005
```

---

## ☁️ Independent Vercel Deployment

This project is fully self-contained in the `clinic-demo` folder and ready for one-click deployment to Vercel:

1. Push your repository to GitHub or GitLab.
2. In the Vercel Dashboard, select **Add New Project** and import the repository.
3. In the project settings, set the **Root Directory** to `clinic-demo`.
4. Leave framework preset as **Next.js** and build command as default (`next build`).
5. Click **Deploy**.

---

## ⚖️ Illustrative Demo Notice

*Aurevia Health & Wellness* is a fictional concept website developed by **Smritora** to showcase digital healthcare design, user experience architecture, and full-stack implementation capabilities. All physician personas, case studies, addresses, and medical services are illustrative.
