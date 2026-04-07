import { 
  mockDatabase, 
  MenuItem, 
  Category, 
  Combo,
  Order, 
  Table, 
  Room, 
  Floor, 
  Banner, 
  Customer, 
  Review, 
  InventoryItem, 
  Supplier, 
  WasteLog,
  Recipe,
  Expense,
  StaffMember,
  Shift,
  AttendanceRecord,
  PayrollEntry,
  RestaurantSettings
} from "../data/mockData";

export type { RestaurantSettings };

// Define strict SaaS API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Simulate Network Latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getCategories = async (): Promise<ApiResponse<Category[]>> => {
  await delay(600); // 600ms latency simulation
  return {
    success: true,
    data: [...mockDatabase.categories].sort((a, b) => a.order - b.order),
    message: "Categories fetched successfully"
  };
};

export const getMenuItems = async (): Promise<ApiResponse<MenuItem[]>> => {
  await delay(800);
  return {
    success: true,
    data: [...mockDatabase.menuItems].sort((a, b) => a.order - b.order),
    message: "Menu items fetched successfully"
  };
};

export const getCombos = async (): Promise<ApiResponse<Combo[]>> => {
  await delay(700);
  return {
    success: true,
    data: [...mockDatabase.combos],
    message: "Combos fetched successfully"
  };
};

export const updateMenuOrder = async (items: MenuItem[]): Promise<ApiResponse<MenuItem[]>> => {
  await delay(400); // Faster latency for mutations
  mockDatabase.menuItems = items;
  return {
    success: true,
    data: items,
    message: "Menu order updated successfully"
  };
};

export const createCombo = async (combo: Omit<Combo, "id">): Promise<ApiResponse<Combo>> => {
  await delay(1000);
  const newCombo = { ...combo, id: `CB-${Math.floor(1000 + Math.random() * 9000)}` };
  mockDatabase.combos.push(newCombo);
  return {
    success: true,
    data: newCombo,
    message: "Combo created successfully"
  };
};

export const getOnlineOrders = async (): Promise<ApiResponse<Order[]>> => {
  await delay(700);
  return {
    success: true,
    data: [...mockDatabase.orders],
    message: "Orders synced successfully"
  };
};

export const updateOrderStatus = async (orderId: string, newStatus: string): Promise<ApiResponse<{id: string, status: string}>> => {
  await delay(400);
  return {
    success: true,
    data: { id: orderId, status: newStatus },
    message: `Order ${orderId} moved to ${newStatus}`
  };
};

export const getTables = async (): Promise<ApiResponse<Table[]>> => {
  await delay(600);
  return {
    success: true,
    data: [...mockDatabase.tables],
    message: "Tables loaded via API"
  };
};

export const updateTableStatus = async (tableId: string, status: string): Promise<ApiResponse<{id: string, status: string}>> => {
  await delay(300);
  return {
    success: true,
    data: { id: tableId, status },
    message: `Table ${tableId} is now ${status}`
  };
};

export const addTables = async (count: number): Promise<ApiResponse<Table[]>> => {
  await delay(800);
  return {
    success: true,
    data: Array.from({length: count}).map((_, i) => ({ id: `tbl-new-${Math.random()}`, name: `TX${i}`, status: 'free', capacity: 4 })),
    message: `Successfully mapped ${count} new table zones.`
  };
};

export const deleteTable = async (tableId: string): Promise<ApiResponse<boolean>> => {
  await delay(500);
  console.log("Table ID decommissioned:", tableId);
  return {
    success: true,
    data: true,
    message: "Table decommissioned successfully"
  };
};

// ======== ROOMS & FLOORS API ========

export const getFloors = async (): Promise<ApiResponse<Floor[]>> => {
  await delay(400);
  return { success: true, data: [...mockDatabase.floors], message: "Floors loaded." };
};

export const getRooms = async (): Promise<ApiResponse<Room[]>> => {
  await delay(600);
  return { success: true, data: [...mockDatabase.rooms], message: "Rooms loaded." };
};

export const addRooms = async (floorId: string, prefix: string, count: number): Promise<ApiResponse<Room[]>> => {
  await delay(800);
  const newRooms = Array.from({length: count}).map((_, i) => {
    return {
       id: `rm-new-${Math.random()}-${i}`,
       floorId: floorId,
       number: `${prefix}${Math.floor(Math.random() * 10)}`,
       status: 'free' as const,
       type: "Standard"
    }
  });

  return {
    success: true,
    data: newRooms,
    message: `Successfully mapped ${count} new rooms to the floor.`
  };
};

export const updateRoomStatus = async (roomId: string, status: string): Promise<ApiResponse<{id: string, status: string}>> => {
  await delay(300);
  return {
    success: true,
    data: { id: roomId, status },
    message: `Room status updated successfully`
  };
};

// ======== CMS API ========

export const getCmsBanners = async (): Promise<ApiResponse<Banner[]>> => {
  await delay(600);
  return { success: true, data: [...mockDatabase.cmsBanners], message: "Banners loaded." };
};

export const updateCmsBannerStatus = async (bannerId: string, status: string): Promise<ApiResponse<{id: string, status: string}>> => {
  await delay(300);
  return { success: true, data: { id: bannerId, status }, message: `Banner is now ${status}` };
};

export const addCmsBanner = async (banner: Omit<Banner, "id">): Promise<ApiResponse<Banner>> => {
  await delay(700);
  const newBanner = { ...banner, id: `bnr-new-${Date.now()}` } as Banner;
  return { success: true, data: newBanner, message: `Promotion created!` };
};

export const deleteCmsBanner = async (bannerId: string): Promise<ApiResponse<boolean>> => {
  await delay(400);
  console.log("Banner ID removed:", bannerId);
  return { success: true, data: true, message: `Banner removed safely.` };
};

// ======== CRM API ========

export const getCustomers = async (): Promise<ApiResponse<Customer[]>> => {
  await delay(500);
  return { success: true, data: [...mockDatabase.crmCustomers], message: "Customers fetched." };
};

export const updateCustomerPoints = async (custId: string, newPoints: number): Promise<ApiResponse<{id: string, points: number}>> => {
  await delay(300);
  return { success: true, data: { id: custId, points: newPoints }, message: `Loyalty points updated!` };
};

// ======== REVIEWS API ========

export const getReviews = async (): Promise<ApiResponse<Review[]>> => {
  await delay(600);
  return { success: true, data: [...mockDatabase.reviewsData], message: "Reviews imported mapping NLP sentiment." };
};

export const replyToReview = async (reviewId: string, replyPayload: string): Promise<ApiResponse<{id: string, staffReply: string}>> => {
  await delay(400);
  return { success: true, data: { id: reviewId, staffReply: replyPayload }, message: "Response published successfully" };
};

// ======== INVENTORY API ========

export const getInventory = async (): Promise<ApiResponse<InventoryItem[]>> => {
  await delay(700);
  return { success: true, data: [...mockDatabase.inventoryItems], message: "Inventory fetched." };
};

export const updateStock = async (itemId: string, newQty: number): Promise<ApiResponse<{id: string, stock: number}>> => {
  await delay(300);
  return { success: true, data: { id: itemId, stock: newQty }, message: "Stock level adjusted." };
};

export const getSuppliers = async (): Promise<ApiResponse<Supplier[]>> => {
  await delay(500);
  return { success: true, data: [...mockDatabase.suppliers], message: "Suppliers loaded." };
};

export const getWasteLogs = async (): Promise<ApiResponse<WasteLog[]>> => {
  await delay(500);
  return { success: true, data: [...mockDatabase.wasteLogs], message: "Waste logs fetched." };
};

export const logWaste = async (waste: Omit<WasteLog, "id">): Promise<ApiResponse<WasteLog>> => {
  await delay(600);
  return { success: true, data: { ...waste, id: `w-${Date.now()}` } as WasteLog, message: "Waste logged successfully." };
};

// ======== RECIPE API ========

export const getRecipes = async (): Promise<ApiResponse<Recipe[]>> => {
  await delay(700);
  return { success: true, data: [...mockDatabase.recipes], message: "Recipes loaded." };
};

export const saveRecipe = async (recipe: Omit<Recipe, "id"> & { id?: string }): Promise<ApiResponse<Recipe>> => {
  await delay(800);
  const newRecipe = { 
    ...recipe, 
    id: recipe.id || `rec-${Date.now()}`,
    lastUpdated: new Date().toISOString().split('T')[0]
  } as Recipe;
  return { success: true, data: newRecipe, message: "Recipe saved successfully." };
};

// ======== EXPENSES API ========

export const getExpenses = async (month?: string): Promise<ApiResponse<Expense[]>> => {
  await delay(600);
  let data = [...mockDatabase.expenses];
  if (month) {
    data = data.filter(e => e.expenseDate.startsWith(month));
  }
  return { success: true, data, message: "Expenses loaded." };
};

export const saveExpense = async (expense: Omit<Expense, "id" | "createdAt"> & { id?: string }): Promise<ApiResponse<Expense>> => {
  await delay(500);
  const newExp = { 
    ...expense, 
    id: expense.id || `exp-${Date.now()}`,
    createdAt: new Date().toISOString()
  } as Expense;
  return { success: true, data: newExp, message: "Expense record updated." };
};

export const deleteExpense = async (id: string): Promise<ApiResponse<boolean>> => {
  await delay(400);
  console.log("Deleted expense ID:", id);
  return { success: true, data: true, message: "Expense removed." };
};

export interface FinancialStats {
  revenue: number,
  expenses: number,
  inventoryValue: number,
  profit: number,
  profitMargin: number
}

export const getExpenseStats = async (month?: string): Promise<ApiResponse<FinancialStats>> => {
  console.log("Filtering financial stats for:", month);
  await delay(800);
  const revenue = mockDatabase.orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  
  const expenses = mockDatabase.expenses
    .reduce((sum, e) => sum + e.amount, 0);
    
  const inventoryValue = mockDatabase.inventoryItems
    .reduce((sum, i) => sum + (i.stock * i.price), 0);
    
  const profit = revenue - expenses;
  const profitMargin = revenue > 0 ? (profit / revenue) * 100 : 0;

  return {
    success: true,
    data: { revenue, expenses, inventoryValue, profit, profitMargin },
    message: "Financial summary calculated."
  };
};

// ======== STAFF MANAGEMENT API ========

export interface StaffStats {
  totalStaff: number;
  onDuty: number;
  attendanceRate: number;
  pendingPayroll: number;
}

export const getStaffMembers = async (): Promise<ApiResponse<StaffMember[]>> => {
  await delay(500);
  return { success: true, data: mockDatabase.staff, message: "Staff list loaded." };
};

export const saveStaffMember = async (staff: StaffMember): Promise<ApiResponse<StaffMember>> => {
  await delay(600);
  console.log("Saving staff member:", staff.name);
  return { success: true, data: staff, message: "Staff profile updated." };
};

export const deleteStaffMember = async (id: string): Promise<ApiResponse<boolean>> => {
  await delay(400);
  console.log("Removing staff member ID:", id);
  return { success: true, data: true, message: "Staff member removed." };
};

export const getShifts = async (date?: string): Promise<ApiResponse<Shift[]>> => {
  await delay(400);
  let data = [...mockDatabase.shifts];
  if (date) data = data.filter(s => s.date === date);
  return { success: true, data, message: "Shifts loaded." };
};

export const getAttendanceLogs = async (date?: string): Promise<ApiResponse<AttendanceRecord[]>> => {
  await delay(400);
  let data = [...mockDatabase.attendance];
  if (date) data = data.filter(a => a.date === date);
  return { success: true, data, message: "Attendance logs loaded." };
};

export const getPayrollHistory = async (month?: string): Promise<ApiResponse<PayrollEntry[]>> => {
  await delay(500);
  let data = [...mockDatabase.payroll];
  if (month) data = data.filter(p => p.month === month);
  return { success: true, data, message: "Payroll history loaded." };
};

export const getStaffStats = async (): Promise<ApiResponse<StaffStats>> => {
  await delay(700);
  const totalStaff = mockDatabase.staff.length;
  const onDuty = mockDatabase.shifts.filter(s => s.status === "Ongoing").length;
  const attendanceRate = 92; // Mocked calculation
  const pendingPayroll = mockDatabase.payroll.filter(p => p.status === "Pending").length;

  return {
    success: true,
    data: { totalStaff, onDuty, attendanceRate, pendingPayroll },
    message: "Staff analytics calculated."
  };
};

// ======== ANALYTICS API ========

export interface SalesTrendEntry {
  label: string;
  revenue: number;
}

export interface ItemStat {
  name: string;
  qty: number;
  revenue: number;
}

export interface StaffPerformanceStat {
  name: string;
  orders: number;
  revenue: number;
  rating: number;
}

export const getSalesTrend = async (period: string): Promise<ApiResponse<SalesTrendEntry[]>> => {
  await delay(800);
  console.log("Fetching sales trend for:", period);
  // Mock time-series data
  const data = [
    { label: "Mon", revenue: 45000 },
    { label: "Tue", revenue: 52000 },
    { label: "Wed", revenue: 48000 },
    { label: "Thu", revenue: 61000 },
    { label: "Fri", revenue: 75000 },
    { label: "Sat", revenue: 95000 },
    { label: "Sun", revenue: 82000 },
  ];
  return { success: true, data, message: "Sales trend loaded." };
};

export const getItemPerformance = async (): Promise<ApiResponse<ItemStat[]>> => {
  await delay(700);
  const items: Record<string, ItemStat> = {};
  
  mockDatabase.orders.forEach(order => {
    order.items.forEach(item => {
      if (!items[item.name]) {
        items[item.name] = { name: item.name, qty: 0, revenue: 0 };
      }
      items[item.name].qty += item.qty;
      // Mock logic: find price from menu
      const menuItem = mockDatabase.menuItems.find(m => m.name === item.name);
      const price = menuItem ? menuItem.price : 100;
      items[item.name].revenue += item.qty * price;
    });
  });

  const sortedData = Object.values(items).sort((a, b) => b.revenue - a.revenue);
  return { success: true, data: sortedData, message: "Item performance calculated." };
};

export const getStaffPerformance = async (): Promise<ApiResponse<StaffPerformanceStat[]>> => {
  await delay(900);
  const staffStats: Record<string, StaffPerformanceStat> = {};

  mockDatabase.orders.forEach(order => {
    if (order.handledById) {
      const staffMember = mockDatabase.staff.find(s => s.id === order.handledById);
      const name = staffMember ? staffMember.name : "Unknown";
      
      if (!staffStats[order.handledById]) {
        staffStats[order.handledById] = { name, orders: 0, revenue: 0, rating: 4.5 + Math.random() * 0.5 };
      }
      staffStats[order.handledById].orders += 1;
      staffStats[order.handledById].revenue += order.total;
    }
  });

  return { success: true, data: Object.values(staffStats), message: "Staff leaderboards updated." };
};

// ======== SETTINGS API ========

export const getSettings = async (): Promise<ApiResponse<RestaurantSettings>> => {
  await delay(600);
  return { success: true, data: mockDatabase.settings, message: "Settings loaded." };
};

export const updateSettings = async (settings: RestaurantSettings): Promise<ApiResponse<RestaurantSettings>> => {
  await delay(800);
  console.log("Saving global settings...");
  return { success: true, data: settings, message: "Configuration saved successfully." };
};

export interface CustomerOrderPayload {
  customerName: string;
  total: number;
  items: { name: string; qty: number; instructions: string }[];
}

export const submitCustomerOrder = async (order: CustomerOrderPayload): Promise<ApiResponse<Order>> => {
  await delay(1000);
  const newOrder: Order = {
    id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    source: "Adruva QR",
    status: "new",
    customerName: order.customerName || "Walk-in Customer",
    total: order.total,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    items: order.items,
    handledById: undefined
  };
  mockDatabase.orders.unshift(newOrder); // Add to top
  return {
    success: true,
    data: newOrder,
    message: "Order placed successfully! Chef is notified."
  };
};
