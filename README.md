# EvoDoc - Healthcare Web Application

EvoDoc is a modernized, unified clinical workflow platform designed specifically for healthcare environments, connecting nurses, receptionists, and doctors.

## Design Philosophy
The application eschews generic "SaaS styling" (like purple gradients or bubbly forms) in favor of a clinical-yet-warm aesthetic. 
- **Colors:** Deep teal/navy for primary hierarchy, warm amber for accents, and muted slate/white backgrounds to reduce eye strain.
- **Typography:** DM Sans (display) and Lora (body) are paired to create a trustworthy, precision-oriented feel.
- **Layouts:** Optimized for high scannability and fast data entry.

## Tech Stack
- React 18
- Vite
- Tailwind CSS v4
- React Router DOM v6
- Lucide React (Icons)

## Setup & Running Locally

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the provided `localhost` URL in your browser.

## Trade-offs & Decisions Made
- **Routing Structure:** A unified app shell (`Layout.jsx`) was constructed with a sidebar that simultaneously reveals both the "Nurse & Receptionist Portal" and the "Doctor Portal". In a real un-mocked application, this would be guarded by role-based authentication rules.
- **State Management & Mock Data:** Since there is no backend required for this demonstration, data is mocked statically in `src/data/mockData.js`. There are functional state updates for form submissions to demonstrate user feedback (e.g., success banners upon saving an intake form or clinical note), but it resets dynamically since it doesn't persist to the static JSON file.
- **Component granularity:** Many sections (like stats cards or detail panels) were grouped together in their respective page files to reduce jumping around for this demonstration scale. In a production app, each individual card and tab logic would be modularized into global `src/components/` files to increase reusability.
# EvoDoc
