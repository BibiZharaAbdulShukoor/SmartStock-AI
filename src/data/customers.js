
// ======================================================
// SMARTSTOCK AI - CUSTOMER SAMPLE DATA
// Static demo data only.
// No LocalStorage, JSON file, or Backend.
// ======================================================

export const customers = [
  {
    id: "CUS-1001",
    name: "Maryam Ahmadi",
    email: "maryam.ahmadi@example.com",
    phone: "+93 70 123 4501",
    address: "Shahr-e-Naw, Street 4",
    city: "Kabul",
    status: "Active",
    segment: "VIP",
    joinDate: "2026-01-12",
    totalOrders: 18,
    totalSpent: 4250,
    notes: "Prefers elegant evening gowns.",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    purchases: [
      {
        id: "ORD-2001",
        item: "Royal Evening Gown",
        date: "2026-11-20",
        amount: 450,
        status: "Completed",
      },
      {
        id: "ORD-2002",
        item: "Classic Bridal Gown",
        date: "2026-10-14",
        amount: 850,
        status: "Completed",
      },
    ],
    activities: [
      {
        title: "Placed a new order",
        description: "Royal Evening Gown",
        date: "2026-11-20",
      },
      {
        title: "Joined SmartStock",
        description: "Customer account created",
        date: "2026-01-12",
      },
    ],
  },

  {
    id: "CUS-1002",
    name: "Fatima Rahimi",
    email: "fatima.rahimi@example.com",
    phone: "+93 70 123 4502",
    address: "Darwaza-e-Malak, Main Road",
    city: "Herat",
    status: "Active",
    segment: "Regular",
    joinDate: "2026-03-05",
    totalOrders: 9,
    totalSpent: 1850,
    notes: "Interested in party dresses.",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    purchases: [
      {
        id: "ORD-2003",
        item: "Elegant Party Dress",
        date: "2026-11-10",
        amount: 280,
        status: "Completed",
      },
    ],
    activities: [
      {
        title: "Completed a purchase",
        description: "Elegant Party Dress",
        date: "2026-11-10",
      },
    ],
  },

  {
    id: "CUS-1003",
    name: "Laila Noori",
    email: "laila.noori@example.com",
    phone: "+93 70 123 4503",
    address: "Karte Ariana, Street 2",
    city: "Mazar-i-Sharif",
    status: "Active",
    segment: "New",
    joinDate: "2026-11-15",
    totalOrders: 2,
    totalSpent: 390,
    notes: "New customer.",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    purchases: [
      {
        id: "ORD-2004",
        item: "Lavender Dream Dress",
        date: "2026-11-18",
        amount: 390,
        status: "Completed",
      },
    ],
    activities: [
      {
        title: "Registered",
        description: "Created a new customer account",
        date: "2026-11-15",
      },
    ],
  },

  {
    id: "CUS-1004",
    name: "Amina Safi",
    email: "amina.safi@example.com",
    phone: "+93 70 123 4504",
    address: "Aino Mina, Block 3",
    city: "Kandahar",
    status: "Inactive",
    segment: "Inactive",
    joinDate: "2025-08-20",
    totalOrders: 5,
    totalSpent: 920,
    notes: "No recent activity.",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    purchases: [],
    activities: [
      {
        title: "Last purchase",
        description: "Classic Party Dress",
        date: "2025-10-12",
      },
    ],
  },

  {
    id: "CUS-1005",
    name: "Zahra Waziri",
    email: "zahra.waziri@example.com",
    phone: "+93 70 123 4505",
    address: "Taimani, Street 10",
    city: "Kabul",
    status: "Active",
    segment: "VIP",
    joinDate: "2025-12-02",
    totalOrders: 24,
    totalSpent: 6800,
    notes: "VIP customer. Prefers premium collections.",
    avatar: "https://randomuser.me/api/portraits/women/5.jpg",
    purchases: [
      {
        id: "ORD-2005",
        item: "Premium Bridal Collection",
        date: "2026-11-25",
        amount: 1200,
        status: "Completed",
      },
    ],
    activities: [
      {
        title: "VIP membership renewed",
        description: "Customer loyalty status updated",
        date: "2026-11-25",
      },
    ],
  },

  {
    id: "CUS-1006",
    name: "Farzana Habibi",
    email: "farzana.habibi@example.com",
    phone: "+93 70 123 4506",
    address: "Jada-e-Maiwand, Street 5",
    city: "Jalalabad",
    status: "Blocked",
    segment: "Regular",
    joinDate: "2026-04-18",
    totalOrders: 3,
    totalSpent: 540,
    notes: "Account temporarily blocked.",
    avatar: "https://randomuser.me/api/portraits/women/6.jpg",
    purchases: [],
    activities: [
      {
        title: "Account blocked",
        description: "Account status changed",
        date: "2026-10-02",
      },
    ],
  },

  {
    id: "CUS-1007",
    name: "Nasrin Akbari",
    email: "nasrin.akbari@example.com",
    phone: "+93 70 123 4507",
    address: "City Center, Main Road",
    city: "Kunduz",
    status: "Active",
    segment: "Regular",
    joinDate: "2026-06-10",
    totalOrders: 12,
    totalSpent: 2450,
    notes: "Regular evening wear customer.",
    avatar: "https://randomuser.me/api/portraits/women/7.jpg",
    purchases: [
      {
        id: "ORD-2006",
        item: "Golden Party Dress",
        date: "2026-11-05",
        amount: 320,
        status: "Completed",
      },
    ],
    activities: [
      {
        title: "Placed an order",
        description: "Golden Party Dress",
        date: "2026-11-05",
      },
    ],
  },

  {
    id: "CUS-1008",
    name: "Shabnam Mohammadi",
    email: "shabnam.mohammadi@example.com",
    phone: "+93 70 123 4508",
    address: "Chowk-e-Takhar, Street 1",
    city: "Taloqan",
    status: "Active",
    segment: "New",
    joinDate: "2026-12-01",
    totalOrders: 1,
    totalSpent: 180,
    notes: "Recently registered.",
    avatar: "https://randomuser.me/api/portraits/women/8.jpg",
    purchases: [],
    activities: [
      {
        title: "Registered",
        description: "Created a new customer account",
        date: "2026-12-01",
      },
    ],
  },

  {
    id: "CUS-1009",
    name: "Madina Qasimi",
    email: "madina.qasimi@example.com",
    phone: "+93 70 123 4509",
    address: "Shahrak-e-Muallimin, Street 2",
    city: "Bamyan",
    status: "Inactive",
    segment: "Inactive",
    joinDate: "2025-05-22",
    totalOrders: 4,
    totalSpent: 760,
    notes: "No recent purchases.",
    avatar: "https://randomuser.me/api/portraits/women/9.jpg",
    purchases: [],
    activities: [
      {
        title: "Last activity",
        description: "Previous purchase",
        date: "2025-09-18",
      },
    ],
  },

  {
    id: "CUS-1010",
    name: "Roya Sediqi",
    email: "roya.sediqi@example.com",
    phone: "+93 70 123 4510",
    address: "Jada-e-Kalan, Street 3",
    city: "Faizabad",
    status: "Active",
    segment: "VIP",
    joinDate: "2025-11-30",
    totalOrders: 16,
    totalSpent: 5100,
    notes: "Interested in bridal collections.",
    avatar: "https://randomuser.me/api/portraits/women/10.jpg",
    purchases: [
      {
        id: "ORD-2007",
        item: "Classic Bridal Gown",
        date: "2026-11-22",
        amount: 950,
        status: "Completed",
      },
    ],
    activities: [
      {
        title: "Purchased a bridal gown",
        description: "Classic Bridal Gown",
        date: "2026-11-22",
      },
    ],
  },
];

// ======================================================
// CUSTOMER REGISTRATION CHART DATA
// ======================================================

export const customerRegistrationData = {
  "7 Days": [
    { name: "Mon", customers: 12 },
    { name: "Tue", customers: 18 },
    { name: "Wed", customers: 15 },
    { name: "Thu", customers: 25 },
    { name: "Fri", customers: 20 },
    { name: "Sat", customers: 32 },
    { name: "Sun", customers: 28 },
  ],

  "30 Days": [
    { name: "Week 1", customers: 65 },
    { name: "Week 2", customers: 82 },
    { name: "Week 3", customers: 74 },
    { name: "Week 4", customers: 105 },
  ],

  "3 Months": [
    { name: "Oct", customers: 210 },
    { name: "Nov", customers: 285 },
    { name: "Dec", customers: 340 },
  ],

  "1 Year": [
    { name: "Jan", customers: 120 },
    { name: "Feb", customers: 145 },
    { name: "Mar", customers: 180 },
    { name: "Apr", customers: 165 },
    { name: "May", customers: 220 },
    { name: "Jun", customers: 245 },
    { name: "Jul", customers: 230 },
    { name: "Aug", customers: 270 },
    { name: "Sep", customers: 290 },
    { name: "Oct", customers: 310 },
    { name: "Nov", customers: 355 },
    { name: "Dec", customers: 390 },
  ],
};

// ======================================================
// CUSTOMER SEGMENT DATA
// ======================================================

export const customerSegmentData = [
  { name: "Regular Customers", value: 45 },
  { name: "VIP Customers", value: 20 },
  { name: "New Customers", value: 25 },
  { name: "Inactive Customers", value: 10 },
];




