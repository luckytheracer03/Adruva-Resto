PROJECT: Adruva Resto (Frontend Phase - Backend Ready)

OBJECTIVE:
Build ONLY the frontend using Next.js, but structure it in a way that it integrates seamlessly later with a Node.js modular monolith backend and Supabase database.

IMPORTANT:
This is NOT a static UI project. Build a dynamic, state-driven, API-ready frontend system.
It is mandatory to update documentation file (`documentation.md`) after every updation and deletion in step by step format.

---

TECH STACK:
* Next.js (App Router)
* Tailwind CSS
* React Hooks (useState, useEffect)

---

ARCHITECTURE RULE:
Follow modular structure aligned with future backend modules.

Modules:
* dashboard
* billing
* pos
* kitchen
* menu
* online-orders
* tables
* rooms
* cms
* reviews
* analytics
* inventory
* recipes
* expenses
* staff
* settings

---

FOLDER STRUCTURE:
/app
/modules
  /dashboard
  /billing
  /pos
  /kitchen
  /menu
  /online-orders
  /tables
  /rooms
  /cms
  /reviews
  /analytics
  /inventory
  /recipes
  /expenses
  /staff
  /settings

/src/shared/components
  /ui
  /layout

/services
  api.js

/data
  mockData.js

---

CRITICAL RULES:
1. DO NOT directly call APIs inside components
2. All data must come from /services layer
3. Use mock data but follow real API response format
4. Each module must be isolated and self-contained
5. Maintain naming consistency with backend modules

---

DATA FORMAT STANDARD:
All data must follow:
{
  success: true,
  data: [],
  message: ""
}

---

STATE MANAGEMENT:
Each module must handle:
* data
* loading
* error

Example:
const [data, setData] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)

---

SERVICE LAYER EXAMPLE:
/services/api.js
export const getOrders = async () => {
  return mockOrders
}

---

MODULE IMPLEMENTATION RULE:
Each module must include:
* List view (table/grid)
* Create/Edit modal
* Status handling (if applicable)
* Filters (basic)

---

UI STRUCTURE:
Global Layout:
* Sidebar (all modules)
* Top Navbar
* Main Content Area

---

UX REQUIREMENTS:
* Loading states (spinners/skeletons)
* Empty states
* Error states
* Responsive design

---

DO NOT:
* Hardcode business logic in UI
* Mix modules together
* Skip state handling
* Build static pages only

---

FUTURE INTEGRATION READY:
Ensure that replacing mock data with real API calls requires minimal changes (only inside /services).

---

END GOAL:
A fully functional frontend system that behaves like a real SaaS product, even without backend.

---

HYBRID UI ARCHITECTURE & COMPONENT USAGE GUIDE:

To maintain a scalable and clean environment, we use a hybrid architecture covering pure primitives and global controller contexts.

1. INVOKING CORE COMPONENTS (Primitives)
Import pure UI components standardly. These depend on custom tailwind rules from `globals.css`:
```tsx
import { Button } from "@/src/shared/components/ui/Button";
import { Badge } from "@/src/shared/components/ui/Badge";
import { Skeleton } from "@/src/shared/components/ui/Skeleton";

<Button variant="primary" size="md">Click Me</Button>
<Badge variant="success">Active</Badge>
```

2. TRIGGERING TOASTS, MODALS & DRAWERS (Global Controller)
Never use local `useState` to manually open/close standard alert modals or toasts. Always use the Global Provider Hooks exported from `src/providers/UIProvider.tsx`.

```tsx
import { useToast, useModal, useDrawer } from "@/src/providers/UIProvider";

export const MyComponent = () => {
  const toast = useToast();
  const { openModal, closeModal } = useModal();
  const { openDrawer, closeDrawer } = useDrawer();

  // Triggering Toast:
  const handleAction = () => {
    toast.success("Action completed successfully!");
  };

  // Triggering Modal safely without re-rendering local scope:
  const handleDelete = () => {
    openModal({
      title: "Confirm Delete",
      content: (
        <div>
           <p>Are you sure you want to delete this?</p>
           <Button onClick={closeModal}>Cancel</Button>
        </div>
      )
    });
  };

  // Triggering Mobile Sidebar Drawer:
  const openMenu = () => {
    openDrawer({
      side: "left",
      title: "Mobile Navigation",
      content: <NavigationLinks />
    });
  };
}
```

3. THEMING & COLORS
Never use hardcoded `text-blue-500` or `bg-red-200`. Always use exact mapped theme semantic tailwind variables:
* Primary Action: `bg-primary` 
* Success/Ready: `bg-success`, `text-success`
* Error/Danger: `bg-danger`, `text-danger`
* Background surfaces: `bg-surface`, `bg-surface-hover`
* Texts: `text-text`, `text-text-muted`
