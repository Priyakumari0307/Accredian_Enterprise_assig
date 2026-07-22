# Accredian Enterprise Portal Clone

A modern, high-performance, fully responsive clone of the [Accredian Enterprise Landing Page](https://enterprise.accredian.com/) built using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

As a major bonus extension, this project includes a backend-integrated **Lead Capture System** and an interactive **Admin Submissions Dashboard** (`/admin`) to search, filter, and export the captured enquiries.

---

## 🚀 Key Features

### 1. Fully Responsive Landing Page
Recreated all sections from the live page with custom layouts:
- **Header & Sticky Navbar**: Dynamic shadow on scroll, section active-state indicators, and mobile overlay drawer menu.
- **Hero Banner**: Engaging copywriting, dual CTAs ("Enquire Now", "Explore Process"), values grid, and a code-editor mockup visual.
- **Corporate Partners**: Clean styled SVG vendor grid highlighting prominent corporate engagements.
- **Stats Section**: Grid cards illustrating key metrics (10K+ Trained, 200+ Sessions, 5K+ Learners) with hover animations.
- **Accredian Edge**: Six core corporate upskilling benefits displayed in clean grid layouts with styled icons.
- **Domain Specialization Hub**: Tab-based interactive component displaying program details, key skills, and syllabus structures for 7 corporate academies.
- **Audience Segments**: A 4-column overview of target client levels (Tech, Non-Tech, Emerging, Senior professionals) and why they benefit.
- **CAT Pedagogy Framework**: A visual representation of the Core, Application, and Transformation learning model.
- **Process Progression**: A 3-step timeline (Analysis ➡️ Custom Plan ➡️ Flexible Delivery) guiding businesses on engagement steps.
- **FAQ Accordion**: 3 category tabs (Course, Delivery, Misc) showing smooth-opening chevron question cards.
- **Testimonial Slider**: An autoplaying carousel showing client reviews, names, corporate titles, and pagination controls.
- **Footer**: Structured addresses, corporate contacts, links, and quick admin dashboard entries.

### 2. Lead Capture System (Bonus & Form Details)
- Custom popup dialog triggered from all "Enquire Now" buttons.
- Form inputs: Name, Corporate Email, Phone Number (with Country Prefix selector), Company Name, Location, Domain specialization academy, Candidate volume, and Delivery mode preference.
- **Validations**: Client-side validation checks input states and returns instant red border styling and error labels beneath corresponding fields.
- **Submit States**: Shows a loading spinner during API transactions and switches to a beautiful green success screen upon resolution.

### 3. API & In-Memory Database
- Serves endpoints via Next.js API route (`/api/enquiry`).
- `POST` handles request payloads, executes server-side validation checks, and saves entries to a global state variable to prevent data reset on hot reloads.
- `GET` serves data sorted chronologically (latest first) to render in the Admin layout.

### 4. Admin Submissions Dashboard (`/admin` - Bonus)
- Highlights captured metrics: Total Leads, Est. Candidate Target, Online/Hybrid preferred counts, and On-site requests.
- Live searchable tabular layout: Filter results by typing name, email, company, or location.
- Dropdown categorizers: Instantly filter leads by selected Domain Specializations or Modalities.
- **CSV Export**: Click "Export CSV" to instantly compile and download a spreadsheet containing the current filtered results.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Custom globals
- **Vector Icons**: Lucide React

---

## 💻 Getting Started (Local Setup)

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn

### Installation
1. Clone the repository or extract the project folder:
   ```bash
   cd Accerdian_Enterprise
   ```
2. Install all node packages:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.
   - Navigate to `/admin` to view the Submissions Dashboard!

### Production Build & Linting
- Build for production deployment (compiles layouts and TypeScript routes):
  ```bash
  npm run build
  ```
- Check for standard lint errors:
  ```bash
  npm run lint
  ```

---

## 🧠 Approach & Thinking

### Component Modularity
- Organised files by function: `/components` houses reusable visual slices (Navbar, Footer, Hero, Faqs, etc.), `/lib` handles database state persistence, and `/api` controls endpoints.
- Avoided importing bulky external sliders or libraries; built clean, functional hooks for tab triggers, accordion menus, and carousel autoplay cycles to keep the JS bundle extremely lightweight.

### Design System
- Integrated Tailwind v4 CSS variables (`globals.css`) using custom color scopes (e.g. `brand-50` through `brand-900`) representing Accredian's blue, white, and navy corporate branding.
- Added premium glassmorphism classes, custom scrollbars, and active state tracking (e.g., navbar tracking active section using window viewport positioning).

---

## 🤖 AI Usage Explanation

### Where AI Assisted Me
- Prototyping structural elements (form structures, type layouts).
- Developing SVG styling for client partners.
- Setting up the TS API route schema and server-side validation filters.

### Manual Enhancements & Refinements
- Modified styling values to match Accredian corporate blue styling.
- Wrote custom state hooks in `EnquiryModal.tsx` for form checks and custom select selectors.
- Added accessibility events (such as closing modal with the Esc key and locking background scroll on modal open).
- Created the CSV Export functionality and dynamic lead metrics inside `/admin`.

---

## 🔮 Future Enhancements (With More Time)
1. **Persistent Database**: Transition the in-memory array to a production SQL database (e.g., Supabase/PostgreSQL) managed with Prisma ORM.
2. **Dashboard Security**: Add Admin login security (via NextAuth.js or Clerk) to prevent unauthorized public access to `/admin` leads.
3. **Notification Service**: Set up active email alerts (via Resend or SendGrid) to notify sales teams immediately when an enterprise enquiry is captured.
