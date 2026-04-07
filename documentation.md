# 📝 Adruva Resto - Development Documentation (Step-by-Step)

Yeh file ek "Living Document" hai. Jab bhi hum code mein kuch naya integrate karenge, update karenge, ya delete karenge, toh main (Senior Developer AI) use yahan step-by-step log karunga. Isse poori development history track hoti rahegi aur handover bahut clear hoga.

---

## 🛠️ Phase 1: Planning, Setup & Learning Hub Integration

- [x] Read and memorized all the Learning Hub files (01 to 16, plus Wireframe).
- [x] Read and internalized the Adruva Solution System Design Document (HTML).
- [x] Started the local Next.js development server.
- [x] Created this `documentation.md` file to track step-by-step progress.
- [x] Updated `instructions.md` to make the updation of `documentation.md` mandatory for every change.

## 🚀 Phase 2: Core Admin Layout & Sidebar Navigation

- [x] Installed `lucide-react` for consistent, crisp SVG icons.
- [x] Designed the `Sidebar.tsx` component inside `src/shared/components/layout`.
- [x] Added all required modules (Dashboard, Billing, POS, Kitchen, Menu, etc.) with their respective Lucide icons.
- [x] Implemented Active and Inactive states based on wireframe colors (Dark Navy `#0B1F3A` background, Active `#2D8CFF` border/icon).
- [x] Created `AdminLayout.tsx` as a wrapper for the sidebar and main content.
- [x] Cleaned up `page.tsx` and replaced it with a dummy Dashboard using the new layout.
- [x] Fixed `app/layout.tsx` by removing default Next.js `min-h-full flex flex-col` logic that was breaking the `h-screen` sidebar structure.
- [x] Added Top Header (`AdminLayout.tsx`) with Search, Notifications, and Profile placeholder to give it a proper SaaS feel.
- [x] Implemented strict Responsive Rules:
  - **Desktop (1024px+):** 240px Sidebar.
  - **Tablet (768px):** 80px collapsed Sidebar.
  - **Mobile (<768px):** Hidden sidebar, replaced by `BottomNav.tsx` (Max 5 priority items, Active tab with Orange color + icon fill).

## 🎨 Phase 3: The 3-Mode Theme Integration

- [x] Architected a scalable CSS Variable system in `globals.css` with mapping to Tailwind v4 via `@theme inline`.
- [x] Implemented a `ThemeContext` Provider (`ThemeProvider.tsx`) that stores the user's preference in `localStorage`.
- [x] Configured Three distinct Themes:
  - ☀️ **Light Mode:** High contrast, strict Adruva brand colors.
  - 🌙 **Dark Mode:** Dark Navy `#0F0F1A`, sleek dark surfaces with muted borders.
  - ✨ **Modern Mode:** Soft glassmorphism (`backdrop-blur`), floating components, and completely distinct aesthetic variants (like pink/purple accents).
- [x] Created a Theme Switcher button nested elegantly next to the notification bell in `AdminLayout.tsx` (Now extracted to `Navbar.tsx`).
- [x] Refactored hardcoded colors in all existing components (`Sidebar`, `BottomNav`, `Layout`, `Dashboard`) to dynamic semantic variables (e.g. `text-text`, `bg-surface`).

## 🧱 Phase 4: Layout Refactoring & Reusable UI Components

- [x] **Layout Architecture:**
  - Extracted the Top Header into its own `src/shared/components/layout/Navbar.tsx`.
  - Renamed and decoupled `AdminLayout.tsx` internally to cleanly export `Layout.tsx`.
- [x] **Reusable UI Component Library (`src/shared/components/ui/`):**
  - `Button.tsx`: Theme-aware button with variants (`primary`, `secondary`, `danger`, `ghost`), loading states (`Loader2`), and standard sizes.
  - `Card.tsx`: Standard surface wrapper supporting padding variants and modern mode glassmorphism + dynamic shadows.
  - `Input.tsx`: Custom mapped input box with inline labels, error states (`border-danger`), and standard focus rings.
  - `Modal.tsx`: Fully-responsive centered overlay with backdrop-blur, overflow block on body scroll, and clean header with "X" close.
  - `Table.tsx`: Modular, highly accessible data table primitive with `TableHeader`, `TableRow`, `TableCell`, etc., compatible with the unified design system.

## 💸 Phase 5: Billing & Invoices Module Development

- [x] **Scaffolded `/billing` App Route:**
  - Created `src/app/billing/page.tsx` as the main layout entry for the module.
  - Implemented dual-tab architecture using `useState` to toggle between **Current Billing** and **Past Invoices** without reloading.
- [x] **Implemented `<BillingScreen />`:**
  - **2-Column Layout:** Built an interactive split layout (Left for KOT/Order Table, Right for Payment Summary).
  - **Financial Modifiers:** Designed interactive Modals for **Split Billing** (Equal/Item) and **Apply Discount** (Percent/Flat) using our unified `Modal` and `Input` components.
  - **Checkout Flow:** Added Payment Methods (Cash/Card/UPI) selector and massive CTA buttons for **Process Payment** and **Generate Invoice**.
- [x] **Implemented `<InvoicesScreen />`:**
  - **Data Table:** Displayed historical invoices using the modular `Table.tsx` primitive, styled beautifully for our Light/Dark/Modern theme.
  - **Refund Management:** Added responsive **Refund** buttons per row that trigger a high-friction confirmation Modal (requires Manager Passcode/Reason) to securely process returns.

## 🍳 Phase 6: Kitchen Display System (KDS) Module
*   [x] **Simplified Unified Interface:** Built `src/app/kitchen/page.tsx` as a clean, normal, highly readable wrapper for active orders.
*   [x] **State-Machine Order Cards (`KitchenScreen.tsx`):**
    *   Replaced timers and VIP glow with a stable, professional **Step-by-Step State Flow**.
    *   Status sequence: `New` ➔ `Accepted` ➔ `Preparing` ➔ `Ready`.
    *   Colors dynamically map per status: Primary (Blue) for New, Info (Cyan) for Accepted, Warning (Orange) for Preparing, Success (Green) for Ready.
    *   Action buttons dynamically change text based on current state (e.g., "Accept Order" ➔ "Start Preparing").
*   [x] **Live Notifications:**
    *   Developed an absolute-positioned floating **Toast Notifications** layer.
    *   When an order is marked as `Ready`, an automated real-time popup asserts: *“Order X is Ready! Cashier and Waiter notified.”*
    *   Toast system utilizes auto-dismiss (`setTimeout` 4s fadeout) to emulate production logic.

## 💳 Phase 7: Point of Sale (POS) Module Development
*   [x] **2-Column Responsive Layout:** Architected `src/app/pos/page.tsx` dividing the screen logically into Menu Catalog (Left) and Live Cash Register Cart (Right).
*   [x] **Interactive Menu Catalog:** 
    *   Added sticky Category filter tabs that utilize scale/opacity animations.
    *   Integrated a live local `Search` query input and a mapped **Barcode Scanner** hardware-ready button.
    *   Menu Items mapped via CSS Grid, with click-to-add functionality.
*   [x] **Dynamic Cash Register:**
    *   Cart items accurately update `quantity` with live `-` and `+` decrementers or delete functionality.
    *   Automatic Calculation engine triggers updates for Subtotal, Tax/GST (5%), and Grand Total.
*   [x] **Payment Terminal Flow:**
    *   Created Payment `Modal` for Split Tender execution (Cash / Digital UPI/Card).
    *   Integrated **Receipt Printout** action shortcut.
*   [x] **End-of-Day (EOD) Operations:**
    *   Built a dedicated `EOD Settlement` analytics modal to mock Z-report aggregations combining Gross daily income before resetting terminal states.

## 🛠️ Phase 8: Strict UI Ecosystem & APIs
*   **API Service Layer Setup:** `mockData.ts` and `api.ts` created to handle realistic promises.
*   **Hybrid Global Context:** Completed `UIProvider.jsx` enabling Context-free local invocation using `useToast, useDrawer, useModal`.
*   **Primitive Injector:** Standardized core UI components forcing `<Button>`, `<Badge>`, and `<Skeleton>`.

## 📋 Phase 9: Menu Management Module
*   **API-Driven State:** Menu lists and categories automatically fetch from `api.ts` exposing robust `loading`, `data`, and `error` parameters resolving into standard Skeleton Loaders.
*   **Reorder Sort Builder:** Developed arrow-based sequence modification for Mobile-first catalog building.
*   **Drawers for Complex Forms:** Setting Prices, Multi-variants, and Nutritional configs seamlessly open within the global right-side `Drawer.tsx`.
*   **QR and Metrics Tab:** Distinct logic displaying quick Top Seller metrics alongside QR Code export functionalities.

## 🚚 Phase 10: Online Orders Aggregator Module
*   **Pipeline Simplification:** Avoided desktop-first Kanban boards for a highly Mobile-friendly **Tabbed Feed Layout** ensuring seamless scrolling on small screens.
*   **Dynamic Source Themes:** Order cards apply respective colors (`#E23744` for Zomato, `#FC8019` for Swiggy) via dynamic class injection to separate pipeline visibility instantly.
*   **One-Click Stage Workflows:** Adopted `Option B` implementation—Cards adapt their Action Buttons (e.g. `Start Prep` -> `Mark Ready` -> `Dispatch`) dynamically based on their local `status` variable avoiding complex dropdown states.
*   **Complex Forms Abstraction:** Integrated `ui/Drawer.tsx` to handle nested Order details containing Customer configurations, Custom instructions, and a layered Redirection to `ui/Modal.tsx` for Refund/Cancellation workflows.

## 🍽️ Phase 11: Tables & Floor Management Layout
*   **Dynamic Visual Counters:** Replicated the reference layout by developing horizontal scrollable KPI widgets tracking Total, Free, Occupied, Reserved, and Cleaning table states derived dynamically.
*   **Bulk Generation Mock:** The `+ Add Tables` input interfaces directly with `api.ts` mapping incremental Table arrays asynchronously.
*   **Advanced 4-State Toggle Cards:** Each grid card functions standalone; bypassing heavy parent computations, allowing instant modification to 4 specific operational modes via Grid buttons.
*   **Robust Deletion Sandbox:** Deletion forces a "Danger Mode" popup Confirmation `openModal` mitigating bulk operations loss.

## 🛏️ Phase 12: Rooms & Floor Mapping Layout
*   **Layered Floor Architecture:** Rooms decoupled directly into horizontal "Floors" (e.g. Ground Floor, 2nd Floor). Users can seamlessly toggle floor-by-floor with active styling filtering down into KPI stats ensuring zero data overload on Mobile arrays.
*   **Auto-Prefix Generator Engine:** Extended the Bulk Generation Logic. E.g if `2nd Floor` is configured with prefix `30`, generating 4 rooms automatically appends realistic nomenclature like `304`, `308`, etc. into the database schema bypassing repetitive user input operations. 
*   **Shared Component Adaptation:** Completely reused the Glassmorphism Table-Tile components altering parameters (like embedding `Room Type` Badges directly inside the card center).
*   **Integrated Action Context:** Replicated Drawer operations mapping the ability to instantly swap `type` (e.g Standard to Suite) and Room Number adjustments independently after automated creation.

## 📣 Phase 13: Customer Management System (CRM/CMS)
*   **Dual Engine Pivot:** Transformed the module to act effectively as the Core CRM mapping 'Customer Profiles' heavily against 'Web Promotions' directly. 
*   **Customer Wallets Tracker:** Each profile generates an embedded visual wallet to display Points dynamically. Included native manual adjustment hooks inside the side-drawer API (`updateCustomerPoints`).
*   **Deep Interaction UX:** Grid items implement scale transitions on hover, creating 'Premium Contextual Clicks'. Clicking on customers loads comprehensive ledger mock representations simulating long-term behavioral data metrics natively inside Side-Drawers.
*   **Realtime Sorting Segments:** Handled array mapping arrays instantly via Filter buttons ('VIP', 'Regular', 'New Hits') without component demounts.

## 📣 Phase 14: Customer Reviews Engine
*   **KPI Sentiment Analytics:** Created a prominent top-level tracker dashboard displaying `Average Ratings`, `Positive Sentiments %` and `Pending Replies` instantly derived from real-time arrays.
*   **Stack Feed Rendering:** Broke away from square grids to develop **Horizontal Review Rows**, drastically improving readability for long-text commentaries inside a mobile-friendly view. Conditional styling attached for Sentiments.
*   **Resolution Workflow:** Clicking a reply triggers a global side-drawer enabling staff templates ('Apology', 'Thank You') mapping directly to the DB without breaking the layout visually.
*   **Virtual Links Modal:** Injected a `Collect Feedback` UI rendering procedural grids serving as simulated QR codes linking directly to a copyable URL.

## 📣 Phase 15: Inventory Management & UI Critical Fix
*   **Sidebar Layout Resolution:** Resolved a routing bug where the `reviews` module was skipping the `<Layout>` wrapper, causing the Sidebar and Top Navbar to disappear. Standardized all module routes to use the global component architecture.
*   **3-Tier Inventory Architecture:**
    *   **Stock Matrix:** Developed a dense data table tracking SKU names, categories, and real-time units (KG, Liters, blocks).
    *   **Pulse Alerts:** Integrated automated "Low Stock" pulse animations and red-color mapping for items falling below their `minLevel` threshold.
    *   **Wastage & Spoilage Logs:** Built a dedicated "Danger-Zone" drawer to record spoilage/theft, which deducts from active stock totals asynchronously via the API layer.
    *   **Supplier CRM:** Created a card-based supplier directory mapping contact info and supply categories directly to inventory items.
    *   **Inventory KPIs:** Added a top-strip dashboard displaying SKU counts, alert counts, and supplier engagement metrics.

## 📣 Phase 16: Recipe Management & Food Costing
*   [x] **Inventory-Linked Recipes:** Developed a high-fidelity system where every recipe maps its ingredients to real-time Inventory SKUs, enabling automatic price sync.
*   [x] **ROI Calculator Logic:** Built a dynamic "Gross Margin" engine that subtracts production costs from selling prices to display real-time profitability percentages.
*   [x] **Portion & Nutrition Control:** Integrated standard portioning logic alongside a "Nutritional Breakdown" preview (Calories, Protein, Carbs, Fat) inside the recipe editor.
*   [x] **Cross-Outlet Sharing:** Developed a "Globe" toggle mapping to a future multi-store sync engine, allowing recipes to be shared globally across the SaaS platform.
*   [x] **Margin Alert Dashboard:** Added KPI cards specifically for average food cost % and "Low Margin" alerts to prioritize menu optimization.

## 📣 Phase 17: Expenses & Financial Management
*   [x] **Unified Cash Flow Dashboard:** Built 4 KPI "Glass Cards" tracking Monthly Revenue (synced from Orders), Expenses, Net Profit, and current Inventory Asset Value.
*   [x] **Categorized Expense Ledger:** Mapped 8 standard operational categories (Raw Material, Salary, Rent, Utilities, etc.) with unique emoji identifiers for instant pipeline recognition.
*   [x] **Visual Share Analytics:** Developed custom CSS-based horizontal bar charts to visualize category distribution share without external charting library bloat.
*   [x] **Dynamic Entry Workflows:** Integrated a "Finance Primary" Drawer for logging expenses including Payment Methods (Cash/UPI/Card) and transaction date-mapping.
*   [x] **Month-over-Month Navigation:** Implemented a state-driven Month Navigator (← MMMM yyyy →) that filters the ledger and recalculates all top-level KPI metrics asynchronously.

## 📣 Phase 18: Staff Management & Human Resources
*   [x] **Staff Directory & Profiles:** Built a high-fidelity card grid for 6+ roles (Admin, Chef, Waiter, etc.) with real-time status badges (Active/On Leave).
*   [x] **Module-Level Permissions:** Integrated a "Permission Matrix" Drawer allowing admins to toggle access for POS, Kitchen, Inventory, and Expenses per staff member.
*   [x] **Dynamic Shift Roster:** Developed a time-mapped "Shift Calendar" view showing Ongoing and Scheduled shifts for the current restaurant floor.
*   [x] **Real-Time Attendance Monitoring:** Built an attendance tracking system with "Clock-In" status and late-entry identification logic.
*   [x] **Payroll & Salary Ledger:** Implemented a financial payout system that calculates Net Pay (Base + Bonus - Deductions) with processed/pending statuses.
*   [x] **Staff KPI Dashboard:** Added specialized cards for Total Strength, On-Duty count, Attendance %, and Payout liability analytics.

## 📣 Phase 19: Analytics & Global Configuration
*   [x] **Multi-Tabbed Analytics Engine:** Built 4 dedicated dashboards for Revenue Trends, Item Performance (Sales by Qty/Rev), Staff Leaderboards, and Custom Reports.
*   [x] **Visual Trend Analytics:** Developed a custom SVG-based Revenue Chart with group-hover tooltips and animated transitions for weekly sales performance.
*   [x] **Staff Efficiency Metrics:** Integrated "Order Handling" logic to track staff performance, avg ratings, and revenue contribution per member.
*   [x] **Custom Report Builder:** Designed a modular "Scope + Range" filter system for Excel/PDF data extraction and download-ready document management.
*   [x] **Centralized Configuration Hub:** Built a vertical sidebar-nav settings interface for Store Profiling, Operating Hours, Tax Compliance, and Payment Gateways.
*   [x] **Hardware & Printer Registry:** Implemented a real-time status-aware printer management grid for "Thermal" and "KDS" hardware configuration.
*   [x] **Advanced Tax Logic:** Developed togglable GST/VAT configuration including Service Charge percentage and GSTIN number mapping.

## 📣 Phase 20: Customer Self-Ordering (QR Experience)
*   [x] **Mobile-First Digital Menu:** Built a high-fidelity, high-speed menu for QR scanners with category tabs and integrated search.
*   [x] **Real-Time Client Cart:** Developed a module-level React Context (`CustomerUIProvider`) for persistent, zero-latency shopping cart management.
*   [x] **Interactive Item Actions:** Implemented "Add to Cart" with quantity controls and visual feedback (Ghost counters).
*   [x] **Bill Breakdown & Checkout:** Created a dedicated order summary page with automated Tax/Service Charge calculations from global settings.
*   [x] **Omni-Channel Payment Simulation:** Designed a professional payment selection UI (UPI, Card, Cash) with a 256-bit secure encryption mock-up.
*   [x] **Kitchen Forwarding:** Integrated `submitCustomerOrder` into the shared API layer to bridge customer selections with the main store order stream.
*   [x] **Specialized Branding Layout:** Implemented a standalone `/customer` layout without dashboard navigation for a pure "Consumer App" feel.

## 📣 Phase 21: High-Fidelity Menu Manager Overhaul
*   [x] **Premium Interactive Grid:** Refactored the menu catalog into a high-density, card-based interface with Veg/Non-Veg indicators, MRP/Selling price comparison, and stock visibility.
*   [x] **Category Management Sidebar:** Implemented a standalone sidebar with item counts, circular thumbnail UI, and active category filtering.
*   [x] **4-Tab Item Architect:** Developed a professional `ItemEditorModal` featuring:
    - **Basic Details:** Name, price, description, and tax configuration.
    - **Tagging Engine:** Branded labels for "Spicy", "Chef Special", etc.
    - **Variants & Addons:** Grouped customization for size, crust, and extra toppings.
    - **Live Preview:** Real-time visual feedback of how the item looks on the digital menu.
*   [x] **Meal Combo Management:** Built a dedicated `ComboModal` for creating bundles with multi-item selection and custom package pricing.
*   [x] **Modular Integration:** Decoupled modal logic from `MenuScreen.tsx` into standalone components using shared modal state.

## 📣 Phase 22: Menu Management Validation & Extended Schema
*   [x] **Positive Value Validation:** Enforced strict non-negative constraints on all pricing and stock fields across `ItemEditorModal` and `ComboModal`. Added `min={0}` and runtime check logic.
*   [x] **Extended Schema:** Integrated `isFeatured`, `availableFrom` (Time), and `availableTo` (Time) into the core `MenuItem` model to support scheduling and featured highlights.
*   * [x] **High-Fidelity Toggle Cards:** Replaced standard inputs with premium, 3-column toggle cards for **Veg Item**, **Featured**, and **Available** status as per reference designs.
*   [x] **Refined Image Upload UI:** Updated the image section to include help text: "Uploaded images are compressed to WebP automatically" and improved the "Choose image" visual depth.
*   [x] **Branded Action Buttons:** Finalized the item editor with the Adruva-branded orange (`#FF5C00`) for the "Save Item" action.

---

_(Future updates will be logged here chronologically)_
