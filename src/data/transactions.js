export const INITIAL_TRANSACTIONS = [
  { id: 1,  date: "2025-01-03", description: "Salary",            category: "Income",        amount: 100000, type: "income"  },
  { id: 2,  date: "2025-01-05", description: "Apartment Rent",    category: "Housing",       amount: 18000, type: "expense" },
  { id: 3,  date: "2025-01-08", description: "Grocery Run",       category: "Food",          amount: 3200,  type: "expense" },
  { id: 4,  date: "2025-01-10", description: "Netflix",           category: "Entertainment", amount: 649,   type: "expense" },
  { id: 5,  date: "2025-01-14", description: "Freelance Project", category: "Income",        amount: 22000, type: "income"  },
  { id: 6,  date: "2025-01-17", description: "Fuel",              category: "Transport",     amount: 2800,  type: "expense" },
  { id: 7,  date: "2025-01-20", description: "Medical Checkup",   category: "Health",        amount: 1500,  type: "expense" },
  { id: 8,  date: "2025-01-22", description: "Dineout",           category: "Food",          amount: 2100,  type: "expense" },
  { id: 9,  date: "2025-02-03", description: "Salary",            category: "Income",        amount: 85000, type: "income"  },
  { id: 10, date: "2025-02-05", description: "Apartment Rent",    category: "Housing",       amount: 18000, type: "expense" },
  { id: 11, date: "2025-02-09", description: "Grocery Run",       category: "Food",          amount: 2900,  type: "expense" },
  { id: 12, date: "2025-02-12", description: "Gym Membership",    category: "Health",        amount: 1200,  type: "expense" },
  { id: 13, date: "2025-02-15", description: "Freelance Project", category: "Income",        amount: 15000, type: "income"  },
  { id: 14, date: "2025-02-18", description: "Electricity Bill",  category: "Utilities",     amount: 1800,  type: "expense" },
  { id: 15, date: "2025-02-21", description: "Movie Tickets",     category: "Entertainment", amount: 900,   type: "expense" },
  { id: 16, date: "2025-02-24", description: "Online Shopping",   category: "Shopping",      amount: 4500,  type: "expense" },
  { id: 17, date: "2025-03-03", description: "Salary",            category: "Income",        amount: 85000, type: "income"  },
  { id: 18, date: "2025-03-05", description: "Apartment Rent",    category: "Housing",       amount: 18000, type: "expense" },
  { id: 19, date: "2025-03-08", description: "Grocery Run",       category: "Food",          amount: 3600,  type: "expense" },
  { id: 20, date: "2025-03-11", description: "Investment Return", category: "Income",        amount: 9000,  type: "income"  },
  { id: 21, date: "2025-03-14", description: "Petrol",            category: "Transport",     amount: 3100,  type: "expense" },
  { id: 22, date: "2025-03-17", description: "Water Bill",        category: "Utilities",     amount: 600,   type: "expense" },
  { id: 23, date: "2025-03-20", description: "Clothes",           category: "Shopping",      amount: 6200,  type: "expense" },
  { id: 24, date: "2025-03-25", description: "Dinner Out",        category: "Food",          amount: 1800,  type: "expense" },
];

export const CATEGORY_COLORS = {
  Housing:       "#6366f1",
  Food:          "#f59e0b",
  Transport:     "#10b981",
  Health:        "#ec4899",
  Entertainment: "#8b5cf6",
  Utilities:     "#06b6d4",
  Shopping:      "#f97316",
  Income:        "#22c55e",
};

export const CATEGORIES = [
  "Housing", "Food", "Transport", "Health",
  "Entertainment", "Utilities", "Shopping", "Income",
];