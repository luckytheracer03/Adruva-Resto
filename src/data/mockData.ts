// Mock database schema modeling the backend structure

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  categoryId: string;
  price: number; // Selling Price
  mrp?: number;  // Original Price
  isVeg: boolean;
  taxType: "Inclusive" | "Exclusive";
  stockCount: number;
  lowStockThreshold: number;
  isActive: boolean;
  isFeatured: boolean;
  availableFrom?: string; // Time string HH:mm
  availableTo?: string;   // Time string HH:mm
  order: number;
  image?: string;
  tags: string[];
  variants: { name: string; price: number }[];
  addons: { groupName: string; items: { name: string; price: number }[] }[];
  nutritionalInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface Category {
  id: string;
  name: string;
  itemCount: number;
  image?: string;
  order: number;
}

export interface Combo {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  itemIds: string[];
  isActive: boolean;
}

export interface Order {
  id: string;
  source: string;
  status: string;
  customerName: string;
  total: number;
  timestamp: string;
  items: { name: string; qty: number; instructions: string }[];
  rider?: { name: string; phone: string };
  handledById?: string; 
}

export interface Table {
  id: string;
  name: string;
  status: "free" | "occupied" | "reserved" | "cleaning";
  capacity: number;
}

export interface Floor {
  id: string;
  name: string;
  prefix: string;
}

export interface Room {
  id: string;
  floorId: string;
  number: string;
  status: "free" | "occupied" | "reserved" | "cleaning" | "maintenance";
  type: string;
}

export interface Banner {
  id: string;
  title: string;
  tagline: string;
  status: "active" | "paused" | "expired";
  bgGradient: string;
  icon: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  points: number;
  segment: "VIP" | "Regular" | "New";
  totalOrders: number;
  lastVisit: string;
}

export interface Review {
  id: string;
  customerName: string;
  tableInfo: string;
  rating: number;
  sentiment: "Positive" | "Neutral" | "Negative";
  comment: string;
  date: string;
  staffReply: string | null;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  minLevel: number;
  price: number;
  supplierId: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  category: string;
}

export interface RecipeIngredient {
  inventoryItemId: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  portions: number;
  sellingPrice: number;
  isShared: boolean;
  lastUpdated: string;
  ingredients: RecipeIngredient[];
}

export interface WasteLog {
  id: string;
  itemName: string;
  qty: number;
  unit: string;
  reason: string;
  date: string;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  expenseDate: string;
  notes: string | null;
  paymentMethod: "cash" | "upi" | "card" | "bank";
  ownerId: string;
  createdAt: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: "Admin" | "Manager" | "Chef" | "Waiter" | "Rider" | "Security";
  phone: string;
  email: string;
  joiningDate: string;
  salary: number;
  status: "Active" | "On Leave" | "Terminated";
  permissions: string[]; // Module IDs they can access
}

export interface Shift {
  id: string;
  staffId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "Scheduled" | "Ongoing" | "Completed" | "Missed";
}

export interface AttendanceRecord {
  id: string;
  staffId: string;
  date: string;
  clockIn: string | null;
  clockOut: string | null;
  status: "Present" | "Absent" | "Late" | "Half Day";
}

export interface PayrollEntry {
  id: string;
  staffId: string;
  month: string; // YYYY-MM
  baseSalary: number;
  bonus: number;
  deductions: number;
  netPay: number;
  status: "Pending" | "Processed";
  processedAt?: string;
}

export interface RestaurantSettings {
  profile: {
    name: string;
    address: string;
    phone: string;
    email: string;
    logo: string;
  };
  hours: {
    day: string;
    open: string;
    close: string;
    isClosed: boolean;
  }[];
  tax: {
    gstEnabled: boolean;
    gstNumber: string;
    serviceCharge: number;
    vatPercent: number;
  };
  payments: {
    upiId: string;
    razorpayKey: string;
    codEnabled: boolean;
  };
  printers: {
    id: string;
    name: string;
    ip: string;
    type: "Thermal" | "KDS" | "Label";
    status: "Online" | "Offline";
  }[];
}

export interface MockDatabase {
  categories: Category[];
  menuItems: MenuItem[];
  combos: Combo[];
  orders: Order[];
  tables: Table[];
  floors: Floor[];
  rooms: Room[];
  cmsBanners: Banner[];
  cmsPolicies: { id: string; type: string; content: string; }[];
  crmCustomers: Customer[];
  reviewsData: Review[];
  inventoryItems: InventoryItem[];
  suppliers: Supplier[];
  wasteLogs: WasteLog[];
  recipes: Recipe[];
  expenses: Expense[];
  staff: StaffMember[];
  shifts: Shift[];
  attendance: AttendanceRecord[];
  payroll: PayrollEntry[];
  settings: RestaurantSettings;
}

export const mockDatabase: MockDatabase = {
  categories: [
    { id: "c1", name: "Starters", itemCount: 3, order: 1 },
    { id: "c2", name: "Mains", itemCount: 2, order: 2 },
    { id: "c3", name: "Beverages", itemCount: 1, order: 3 },
  ] as Category[],

  menuItems: [
    { 
      id: "M1", 
      name: "Paneer Butter Masala", 
      description: "Creamy tomato curry with soft paneer cubes",
      categoryId: "c2", 
      price: 320, 
      mrp: 380,
      isVeg: true,
      taxType: "Inclusive",
      stockCount: 45,
      lowStockThreshold: 10,
      isActive: true,
      isFeatured: true,
      availableFrom: "10:00",
      availableTo: "22:00",
      order: 1,
      image: "https://adruva.com/images/paneer.jpg",
      tags: ["Chef's Special", "Best Seller"],
      variants: [{ name: "Half", price: 180 }, { name: "Full", price: 320 }],
      addons: [{ groupName: "Extra Toppings", items: [{ name: "Extra Butter", price: 20 }, { name: "Cheese", price: 50 }] }],
      nutritionalInfo: { calories: 450, protein: 12, carbs: 15, fat: 38 }
    },
    { 
      id: "M2", 
      name: "Butter Naan", 
      description: "Freshly baked clay oven bread with butter",
      categoryId: "c2", 
      price: 60, 
      mrp: 80,
      isVeg: true,
      taxType: "Inclusive",
      stockCount: 100,
      lowStockThreshold: 20,
      isActive: true,
      isFeatured: false,
      order: 2,
      tags: [],
      variants: [],
      addons: []
    },
    { 
      id: "S1", 
      name: "Samosa", 
      description: "Crisp veg snack",
      categoryId: "c1", 
      price: 50, 
      mrp: 50,
      isVeg: true,
      taxType: "Inclusive",
      stockCount: 50,
      lowStockThreshold: 5,
      isActive: true,
      isFeatured: false,
      order: 1,
      tags: ["Snack"],
      variants: [],
      addons: []
    },
  ] as MenuItem[],

  combos: [
    {
      id: "cb1",
      name: "Family Feast",
      description: "2 Mains + 4 Naans + 1 Beverage",
      price: 850,
      itemIds: ["M1", "M3", "M2", "D1"],
      isActive: true
    }
  ] as Combo[],

  orders: [
    {
      id: "ORD-1045",
      source: "Zomato",
      status: "new",
      customerName: "Rahul Sharma",
      total: 620,
      timestamp: "10:24 AM",
      handledById: "st-2",
      items: [
        { name: "Paneer Butter Masala", qty: 1, instructions: "Make it spicy" },
        { name: "Butter Naan", qty: 4, instructions: "" },
      ]
    },
    {
      id: "ORD-1046",
      source: "Swiggy",
      status: "preparing",
      customerName: "Sneha G.",
      total: 350,
      timestamp: "10:15 AM",
      handledById: "st-3",
      items: [
        { name: "Chicken Tikka", qty: 1, instructions: "" },
        { name: "Fresh Lime Soda", qty: 1, instructions: "Less ice, sweet" }
      ]
    },
    {
      id: "ORD-1047",
      source: "Adruva Web",
      status: "ready",
      customerName: "Karan Desai",
      total: 1200,
      timestamp: "09:42 AM",
      handledById: "st-4",
      rider: { name: "Mahesh", phone: "9876543210" },
      items: [
        { name: "Dal Makhani", qty: 2, instructions: "" },
        { name: "Butter Naan", qty: 6, instructions: "Extra butter" },
      ]
    },
    {
      id: "ORD-1048",
      source: "Zomato",
      status: "dispatched",
      customerName: "Aditi Singh",
      total: 180,
      timestamp: "09:30 AM",
      handledById: "st-2",
      rider: { name: "Raju", phone: "1234567890" },
      items: [
        { name: "Veg Crispy", qty: 1, instructions: "" },
      ]
    }
  ] as Order[],

  tables: [
    { id: "tbl-1", name: "T1", status: "free", capacity: 4 },
    { id: "tbl-2", name: "T2", status: "occupied", capacity: 2 },
    { id: "tbl-3", name: "T3", status: "reserved", capacity: 8 },
    { id: "tbl-4", name: "T4", status: "cleaning", capacity: 4 },
    { id: "tbl-5", name: "T5", status: "free", capacity: 6 },
    { id: "tbl-6", name: "T6", status: "free", capacity: 2 },
  ] as Table[],

  floors: [
    { id: "f-1", name: "Ground Floor", prefix: "10" },
    { id: "f-2", name: "1st Floor (AC)", prefix: "20" },
    { id: "f-3", name: "2nd Floor (Balcony)", prefix: "30" }
  ] as Floor[],

  rooms: [
    { id: "rm-101", floorId: "f-1", number: "101", status: "free", type: "Standard" },
    { id: "rm-102", floorId: "f-1", number: "102", status: "occupied", type: "Standard" },
    { id: "rm-201", floorId: "f-2", number: "201", status: "cleaning", type: "Premium" },
    { id: "rm-202", floorId: "f-2", number: "202", status: "free", type: "Suite" },
    { id: "rm-301", floorId: "f-3", number: "301", status: "reserved", type: "Premium VIP" }
  ] as Room[],

  cmsBanners: [
    { id: "bnr-1", title: "Weekend Fiesta", tagline: "Flat 20% OFF on all Dine-in bills", status: "active", bgGradient: "from-purple-500 to-indigo-600", icon: "🎉" },
    { id: "bnr-2", title: "Navratri Special Thali", tagline: "Pure Veg Unlimited Meals start @ 499/-", status: "active", bgGradient: "from-orange-500 to-red-500", icon: "🍲" },
    { id: "bnr-3", title: "Happy Hours Pitcher", tagline: "Buy 1 Get 1 Free on Cocktails before 7 PM", status: "paused", bgGradient: "from-emerald-400 to-cyan-500", icon: "🍸" }
  ] as Banner[],

  cmsPolicies: [
    { id: "pol-1", type: "Refund Policy", content: "Refunds for online orders will be processed within 5-7 working days directly to the source account." },
    { id: "pol-2", type: "Store Rules", content: "Right to admission reserved. Outside food and beverages are strictly prohibited." }
  ],

  crmCustomers: [
    { id: "cust-1", name: "Rahul Verma", phone: "+91 9876543210", email: "rahul.v@example.com", points: 1250, segment: "VIP", totalOrders: 42, lastVisit: "2026-04-06" },
    { id: "cust-2", name: "Priya Sharma", phone: "+91 8765432109", email: "priya.s@example.com", points: 120, segment: "New", totalOrders: 2, lastVisit: "2026-04-05" },
    { id: "cust-3", name: "Amit Singh", phone: "+91 7654321098", email: "", points: 450, segment: "Regular", totalOrders: 15, lastVisit: "2026-03-22" },
    { id: "cust-4", name: "Kavita Reddy", phone: "+91 9988776655", email: "kavita.r@mail.com", points: 2800, segment: "VIP", totalOrders: 85, lastVisit: "2026-04-07" },
    { id: "cust-5", name: "Suresh Menon", phone: "+91 6655443322", email: "", points: 0, segment: "New", totalOrders: 1, lastVisit: "2026-04-02" }
  ] as Customer[],

  reviewsData: [
    { id: "rev-1", customerName: "Aman Gupta", tableInfo: "Dine-in (Table 4)", rating: 5, sentiment: "Positive", comment: "The paneer tikka was absolutely marvelous. Great atmosphere, staff is extremely polite.", date: "2026-04-06T14:30:00Z", staffReply: null },
    { id: "rev-2", customerName: "Sunitha Rao", tableInfo: "Delivery (Zomato)", rating: 2, sentiment: "Negative", comment: "Food was cold when it arrived. The packaging was completely messed up and curry spilled everywhere.", date: "2026-04-05T20:15:00Z", staffReply: "We deeply apologize for the packaging failure, Sunitha. We are issuing you a 100% refund code for your next order." },
    { id: "rev-3", customerName: "Vikas K.", tableInfo: "Dine-in (Balcony 2)", rating: 3, sentiment: "Neutral", comment: "Decent food but the waiting time was almost 45 minutes for a simple biryani. Need to improve speed.", date: "2026-04-04T13:45:00Z", staffReply: null },
    { id: "rev-4", customerName: "Rohan M.", tableInfo: "Takeaway", rating: 4, sentiment: "Positive", comment: "Good portion sizes. Liked the complimentary dessert.", date: "2026-04-07T11:20:00Z", staffReply: null }
  ] as Review[],

  inventoryItems: [
    { id: "inv-1", name: "Basmati Rice", category: "Grains", stock: 120, unit: "kg", minLevel: 50, price: 95, supplierId: "sup-1" },
    { id: "inv-2", name: "Amul Butter", category: "Dairy", stock: 12, unit: "blocks", minLevel: 10, price: 450, supplierId: "sup-2" },
    { id: "inv-3", name: "Tomato", category: "Vegetables", stock: 8, unit: "kg", minLevel: 15, price: 40, supplierId: "sup-3" },
    { id: "inv-4", name: "Chicken Breast", category: "Meat", stock: 45, unit: "kg", minLevel: 20, price: 280, supplierId: "sup-4" },
    { id: "inv-5", name: "Cooking Oil", category: "Essentials", stock: 15, unit: "L", minLevel: 25, price: 160, supplierId: "sup-1" }
  ] as InventoryItem[],

  suppliers: [
    { id: "sup-1", name: "Global Grains Pvt Ltd", contact: "+91 90000 11111", category: "Dry Goods" },
    { id: "sup-2", name: "Amul Distribution", contact: "1800 258 3333", category: "Dairy" },
    { id: "sup-3", name: "Fresh Farms Mandi", contact: "+91 88888 77777", category: "Vegetables" },
    { id: "sup-4", name: "Premium Meats Hub", contact: "+91 77777 66666", category: "Non-Veg" }
  ] as Supplier[],

  wasteLogs: [
    { id: "w-1", itemName: "Tomato", qty: 2.5, unit: "kg", reason: "Spoilage", date: "2026-04-06" },
    { id: "w-2", itemName: "Cooking Oil", qty: 1, unit: "L", reason: "Leakage", date: "2026-04-05" }
  ] as WasteLog[],

  recipes: [
    {
      id: "rec-1",
      name: "Paneer Butter Masala",
      category: "Mains",
      portions: 1,
      sellingPrice: 320,
      isShared: true,
      lastUpdated: "2026-04-07",
      ingredients: [
        { inventoryItemId: "inv-2", quantity: 0.05, unit: "blocks" }, // Butter
        { inventoryItemId: "inv-3", quantity: 0.2, unit: "kg" },   // Tomato
        // Note: Paneer ID not in current inventory, but we'll assume it exists or use dummy
      ]
    },
    {
      id: "rec-2",
      name: "Dal Makhani",
      category: "Mains",
      portions: 1,
      sellingPrice: 240,
      isShared: false,
      lastUpdated: "2026-04-06",
      ingredients: [
        { inventoryItemId: "inv-1", quantity: 0.1, unit: "kg" },   // Rice (Dummy mapping)
        { inventoryItemId: "inv-2", quantity: 0.02, unit: "blocks" } // Butter
      ]
    }
  ],

  expenses: [
    { id: "exp-1", category: "raw_material", amount: 15200, expenseDate: "2026-04-01", notes: "Vegetable stack & dairy", paymentMethod: "cash", ownerId: "admin", createdAt: "2026-04-01T10:00:00Z" },
    { id: "exp-2", category: "salary", amount: 45000, expenseDate: "2026-04-02", notes: "Chef salary installment", paymentMethod: "bank", ownerId: "admin", createdAt: "2026-04-02T12:00:00Z" },
    { id: "exp-3", category: "utilities", amount: 8400, expenseDate: "2026-04-03", notes: "Electricity bill", paymentMethod: "upi", ownerId: "admin", createdAt: "2026-04-03T15:30:00Z" },
    { id: "exp-4", category: "rent", amount: 120000, expenseDate: "2026-04-01", notes: "Main outlet rent", paymentMethod: "bank", ownerId: "admin", createdAt: "2026-04-01T09:00:00Z" },
    { id: "exp-5", category: "marketing", amount: 5000, expenseDate: "2026-04-04", notes: "Instagram ads", paymentMethod: "card", ownerId: "admin", createdAt: "2026-04-04T18:00:00Z" },
    { id: "exp-6", category: "maintenance", amount: 1200, expenseDate: "2026-04-05", notes: "AC servicing", paymentMethod: "cash", ownerId: "admin", createdAt: "2026-04-05T11:00:00Z" },
  ],

  staff: [
    { id: "st-1", name: "Vikram Malhotra", role: "Admin", phone: "9123456780", email: "vikram@adruva.com", joiningDate: "2024-01-10", salary: 75000, status: "Active", permissions: ["all"] },
    { id: "st-2", name: "Anjali Deshmukh", role: "Manager", phone: "9823122334", email: "anjali@adruva.com", joiningDate: "2024-02-15", salary: 45000, status: "Active", permissions: ["pos", "inventory", "staff"] },
    { id: "st-3", name: "Chef Harpal", role: "Chef", phone: "9988776655", email: "harpal@kitchen.com", joiningDate: "2024-03-01", salary: 60000, status: "Active", permissions: ["kitchen", "inventory", "recipes"] },
    { id: "st-4", name: "Suresh Waiter", role: "Waiter", phone: "9554433221", email: "", joiningDate: "2024-05-12", salary: 18000, status: "Active", permissions: ["pos"] },
    { id: "st-5", name: "Anita Waitress", role: "Waiter", phone: "9443322110", email: "", joiningDate: "2024-06-20", salary: 18000, status: "Active", permissions: ["pos"] },
    { id: "st-6", name: "Ramesh Rider", role: "Rider", phone: "9332211009", email: "", joiningDate: "2024-07-05", salary: 15000, status: "Active", permissions: ["online-orders"] },
  ],

  shifts: [
    { id: "sh-1", staffId: "st-2", date: "2026-04-07", startTime: "09:00", endTime: "18:00", status: "Ongoing" },
    { id: "sh-2", staffId: "st-3", date: "2026-04-07", startTime: "11:00", endTime: "22:00", status: "Ongoing" },
    { id: "sh-3", staffId: "st-4", date: "2026-04-07", startTime: "10:00", endTime: "19:00", status: "Ongoing" },
    { id: "sh-4", staffId: "st-5", date: "2026-04-07", startTime: "16:00", endTime: "23:00", status: "Scheduled" },
  ],

  attendance: [
    { id: "at-1", staffId: "st-2", date: "2026-04-07", clockIn: "08:55", clockOut: null, status: "Present" },
    { id: "at-2", staffId: "st-3", date: "2026-04-07", clockIn: "11:05", clockOut: null, status: "Late" },
    { id: "at-3", staffId: "st-4", date: "2026-04-07", clockIn: "09:50", clockOut: null, status: "Present" },
  ],

  payroll: [
    { id: "py-1", staffId: "st-1", month: "2026-03", baseSalary: 75000, bonus: 5000, deductions: 2500, netPay: 77500, status: "Processed", processedAt: "2026-03-31" },
    { id: "py-2", staffId: "st-2", month: "2026-03", baseSalary: 45000, bonus: 2000, deductions: 1000, netPay: 46000, status: "Processed", processedAt: "2026-03-31" },
    { id: "py-3", staffId: "st-3", month: "2026-03", baseSalary: 60000, bonus: 0, deductions: 1500, netPay: 58500, status: "Processed", processedAt: "2026-03-31" },
  ],
  settings: {
    profile: {
      name: "Adruva Resto - Main Outlet",
      address: "123, Foodie Street, Mumbai, MH",
      phone: "+91 9988776655",
      email: "contact@adruva.com",
      logo: "https://adruva.com/logo.png"
    },
    hours: [
      { day: "Monday", open: "10:00 AM", close: "11:00 PM", isClosed: false },
      { day: "Tuesday", open: "10:00 AM", close: "11:00 PM", isClosed: false },
      { day: "Wednesday", open: "10:00 AM", close: "11:00 PM", isClosed: false },
      { day: "Thursday", open: "10:00 AM", close: "11:00 PM", isClosed: false },
      { day: "Friday", open: "10:00 AM", close: "12:00 AM", isClosed: false },
      { day: "Saturday", open: "10:00 AM", close: "12:00 AM", isClosed: false },
      { day: "Sunday", open: "10:00 AM", close: "11:00 PM", isClosed: false },
    ],
    tax: {
      gstEnabled: true,
      gstNumber: "27AAAAA0000A1Z5",
      serviceCharge: 5,
      vatPercent: 0
    },
    payments: {
      upiId: "adruva@okaxis",
      razorpayKey: "rzp_live_XXXXXXXX",
      codEnabled: true
    },
    printers: [
      { id: "p1", name: "Main Counter", ip: "192.168.1.100", type: "Thermal", status: "Online" },
      { id: "p2", name: "Kitchen KOT", ip: "192.168.1.101", type: "KDS", status: "Online" }
    ]
  }
};
