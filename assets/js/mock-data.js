const mockProducts = [
  { id: 1, name: "Organic Bananas", category: "Fruits", price: 1.99, stock: 150, icon: "🍌" },
  { id: 2, name: "Whole Milk 1 Gallon", category: "Dairy", price: 3.49, stock: 45, icon: "🥛" },
  { id: 3, name: "Fresh Spinach", category: "Vegetables", price: 2.50, stock: 80, icon: "🥬" },
  { id: 4, name: "Whole Wheat Bread", category: "Bakery", price: 2.99, stock: 30, icon: "🍞" },
  { id: 5, name: "Free Range Eggs (Dozen)", category: "Dairy", price: 4.99, stock: 60, icon: "🥚" },
  { id: 6, name: "Boneless Chicken Breast", category: "Meat", price: 7.99, stock: 25, icon: "🍗" },
  { id: 7, name: "Ground Coffee", category: "Beverages", price: 8.50, stock: 100, icon: "☕" },
  { id: 8, name: "Olive Oil 500ml", category: "Pantry", price: 6.99, stock: 12, icon: "🫒" },
];

const mockCategories = ["All", "Fruits", "Vegetables", "Dairy", "Bakery", "Meat", "Beverages", "Pantry"];

const mockOrders = [
  { id: "ORD-1001", customer: "John Doe", date: "2023-10-25", quantity: 3, total: 45.50, status: "Delivered", items: [{id: 7, name: "Ground Coffee", price: 8.50, quantity: 3, icon: "☕"}, {id: 2, name: "Whole Milk 1 Gallon", price: 3.49, quantity: 1, icon: "🥛"}] },
  { id: "ORD-1002", customer: "Jane Smith", date: "2023-10-26", quantity: 12, total: 112.00, status: "Processing", items: [{id: 8, name: "Olive Oil 500ml", price: 6.99, quantity: 2, icon: "🫒"}] },
  { id: "ORD-1003", customer: "Alice Johnson", date: "2023-10-27", quantity: 2, total: 24.99, status: "Shipped", items: [{id: 1, name: "Organic Bananas", price: 1.99, quantity: 2, icon: "🍌"}] },
  { id: "ORD-1004", customer: "Bob Brown", date: "2023-10-27", quantity: 1, total: 8.50, status: "Pending", items: [{id: 6, name: "Boneless Chicken Breast", price: 7.99, quantity: 1, icon: "🍗"}] },
];

const mockCustomers = [
  { id: "CUST-001", name: "John Doe", email: "john@example.com", phone: "555-0101", status: "Active" },
  { id: "CUST-002", name: "Jane Smith", email: "jane@example.com", phone: "555-0102", status: "Active" },
  { id: "CUST-003", name: "Alice Johnson", email: "alice@example.com", phone: "555-0103", status: "Inactive" },
  { id: "CUST-004", name: "Bob Brown", email: "bob@example.com", phone: "555-0104", status: "Active" },
];

const mockAnalytics = {
  totalSales: 15420.50,
  ordersToday: 24,
  activeCustomers: 1205,
  lowStockItems: 5
};

window.mockData = {
  products: mockProducts,
  categories: mockCategories,
  orders: mockOrders,
  customers: mockCustomers,
  analytics: mockAnalytics
};
