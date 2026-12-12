export const periods = ["7 Days", "30 Days", "3 Months", "1 Year"];

export const summaryByPeriod = {
  "7 Days": [
    {
      title: "Total Sales",
      value: "$12,480",
      growth: "+8.4%",
      note: "vs. previous 7 days",
      icon: "sales",
    },
    {
      title: "Total Orders",
      value: "186",
      growth: "+6.2%",
      note: "vs. previous 7 days",
      icon: "orders",
    },
    {
      title: "Total Rentals",
      value: "74",
      growth: "+9.1%",
      note: "vs. previous 7 days",
      icon: "rentals",
    },
    {
      title: "Total Customers",
      value: "2,480",
      growth: "+3.8%",
      note: "new customers",
      icon: "customers",
    },
  ],
  "30 Days": [
    {
      title: "Total Sales",
      value: "$68,750",
      growth: "+18%",
      note: "vs. previous 30 days",
      icon: "sales",
    },
    {
      title: "Total Orders",
      value: "1,248",
      growth: "+12%",
      note: "vs. previous 30 days",
      icon: "orders",
    },
    {
      title: "Total Rentals",
      value: "482",
      growth: "+10%",
      note: "vs. previous 30 days",
      icon: "rentals",
    },
    {
      title: "Total Customers",
      value: "2,480",
      growth: "+15%",
      note: "new customers",
      icon: "customers",
    },
  ],
  "3 Months": [
    {
      title: "Total Sales",
      value: "$184,320",
      growth: "+14.6%",
      note: "vs. previous 3 months",
      icon: "sales",
    },
    {
      title: "Total Orders",
      value: "3,640",
      growth: "+11.2%",
      note: "vs. previous 3 months",
      icon: "orders",
    },
    {
      title: "Total Rentals",
      value: "1,306",
      growth: "+8.7%",
      note: "vs. previous 3 months",
      icon: "rentals",
    },
    {
      title: "Total Customers",
      value: "2,480",
      growth: "+12.4%",
      note: "new customers",
      icon: "customers",
    },
  ],
  "1 Year": [
    {
      title: "Total Sales",
      value: "$742,900",
      growth: "+21.3%",
      note: "vs. previous year",
      icon: "sales",
    },
    {
      title: "Total Orders",
      value: "14,820",
      growth: "+17.5%",
      note: "vs. previous year",
      icon: "orders",
    },
    {
      title: "Total Rentals",
      value: "5,482",
      growth: "+13.8%",
      note: "vs. previous year",
      icon: "rentals",
    },
    {
      title: "Total Customers",
      value: "2,480",
      growth: "+19.1%",
      note: "new customers",
      icon: "customers",
    },
  ],
};

export const salesData = [
  { date: "Nov 1", sales: 38000, orders: 32 },
  { date: "Nov 5", sales: 43000, orders: 38 },
  { date: "Nov 8", sales: 52000, orders: 46 },
  { date: "Nov 12", sales: 47000, orders: 42 },
  { date: "Nov 15", sales: 58000, orders: 55 },
  { date: "Nov 19", sales: 55000, orders: 51 },
  { date: "Nov 22", sales: 51000, orders: 48 },
  { date: "Nov 26", sales: 59000, orders: 61 },
  { date: "Nov 30", sales: 56000, orders: 57 },
  { date: "Dec 4", sales: 68000, orders: 70 },
];

export const topDresses = [
  {
    id: 1,
    name: "Royal Evening Gown",
    sales: 280,
    category: "Evening Dress",
    price: "$420",
    color: "from-slate-700 to-slate-950",
    initials: "RE",
  },
  {
    id: 2,
    name: "Elegant Party Dress",
    sales: 240,
    category: "Party Dress",
    price: "$260",
    color: "from-rose-700 to-red-950",
    initials: "EP",
  },
  {
    id: 3,
    name: "Bridal Gown",
    sales: 180,
    category: "Bridal Dress",
    price: "$850",
    color: "from-stone-200 to-stone-400",
    initials: "BG",
  },
  {
    id: 4,
    name: "Golden Engagement Dress",
    sales: 156,
    category: "Engagement Dress",
    price: "$390",
    color: "from-amber-500 to-yellow-800",
    initials: "GE",
  },
  {
    id: 5,
    name: "Classic Prom Dress",
    sales: 132,
    category: "Prom Dress",
    price: "$310",
    color: "from-violet-700 to-indigo-950",
    initials: "CP",
  },
];

export const categoryData = [
  { name: "Evening Dress", value: 32, amount: 22000 },
  { name: "Party Dress", value: 28, amount: 19250 },
  { name: "Bridal Dress", value: 22, amount: 15125 },
  { name: "Engagement Dress", value: 10, amount: 6875 },
  { name: "Prom Dress", value: 8, amount: 5500 },
];

export const paymentData = [
  { name: "Credit Card", value: 42, amount: 28875, transactions: 524 },
  { name: "Bank Transfer", value: 34, amount: 23375, transactions: 424 },
  { name: "Cash", value: 18, amount: 12375, transactions: 225 },
  { name: "Online Payment", value: 6, amount: 4125, transactions: 75 },
];

export const activities = [
  {
    id: 1,
    type: "order",
    title: "New order #ORD-1248",
    description: "A new dress order has been placed.",
    time: "2 hours ago",
    actor: "Admin User",
  },
  {
    id: 2,
    type: "rental",
    title: "Rental returned #R-102",
    description: "Royal Evening Gown was returned successfully.",
    time: "3 hours ago",
    actor: "Staff Member",
  },
  {
    id: 3,
    type: "customer",
    title: "New customer registered",
    description: "A new customer account was created.",
    time: "4 hours ago",
    actor: "System",
  },
  {
    id: 4,
    type: "stock",
    title: "Stock updated: Royal Gown (+5)",
    description: "Inventory quantity was updated.",
    time: "5 hours ago",
    actor: "Admin User",
  },
  {
    id: 5,
    type: "payment",
    title: "Payment received #PAY-880",
    description: "A successful card payment was recorded.",
    time: "Yesterday",
    actor: "Admin User",
  },
  {
    id: 6,
    type: "order",
    title: "Order delivered #ORD-1239",
    description: "Customer order status changed to delivered.",
    time: "Yesterday",
    actor: "Staff Member",
  },
];

export const inventoryData = [
  { label: "In Stock", value: 68, count: 324 },
  { label: "Low Stock", value: 22, count: 104 },
  { label: "Out of Stock", value: 10, count: 48 },
];

export const reportTableRows = [
  {
    id: "ORD-1248",
    customer: "Ariana K.",
    type: "Sale",
    amount: "$420",
    status: "Completed",
    date: "Dec 10, 2026",
  },
  {
    id: "ORD-1247",
    customer: "Mina S.",
    type: "Sale",
    amount: "$260",
    status: "Processing",
    date: "Dec 09, 2026",
  },
  {
    id: "R-102",
    customer: "Sara A.",
    type: "Rental",
    amount: "$180",
    status: "Returned",
    date: "Dec 09, 2026",
  },
  {
    id: "ORD-1245",
    customer: "Laila M.",
    type: "Sale",
    amount: "$850",
    status: "Completed",
    date: "Dec 08, 2026",
  },
];
