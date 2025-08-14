// 1. Active users
const users = [
  { name: "Alice", online: true },
  { name: "Bob", online: false },
  { name: "Charlie", online: true },
  { name: "David", online: false }
];

let activeUsers = users.filter((item) => item.online === true)
console.log(activeUsers)

// 2. Expensive products
const products = [
  { name: "Laptop", price: 80000 },
  { name: "Phone", price: 45000 },
  { name: "Tablet", price: 55000 },
  { name: "Headphones", price: 5000 }
];

let expensiveProducts = products.filter((product) => product.price > 50000)
console.log(expensiveProducts)

// 3. Movies released after 2020
const movies = [
  { title: "Avengers: Endgame", year: 2019 },
  { title: "Spider-Man: No Way Home", year: 2021 },
  { title: "Oppenheimer", year: 2023 },
  { title: "Inception", year: 2010 }
];

let movieReleased = movies.filter((movie) => movie.year > 2020)
console.log(movieReleased)

// 4. Emails with keyword
const emails = [
  { subject: "Urgent: Meeting at 5 PM" },
  { subject: "Party Invitation" },
  { subject: "Urgent: Payment Reminder" },
  { subject: "Weekend Trip Plan" }
];

let urgentKeyword = emails.filter((email) => email.subject.includes("Urgent"))
console.log(urgentKeyword)
// 5. Vehicles with low mileage
const vehicles = [
  { brand: "Toyota", mileage: 30000 },
  { brand: "Honda", mileage: 60000 },
  { brand: "BMW", mileage: 45000 },
  { brand: "Suzuki", mileage: 80000 }
];
let lowMileage = vehicles.filter((vehicle) => vehicle.mileage < 50000)
console.log(lowMileage)
// 6. Pending orders
const orders = [
  { orderId: 101, status: "pending" },
  { orderId: 102, status: "delivered" },
  { orderId: 103, status: "pending" },
  { orderId: 104, status: "shipped" }
];
let pendingOrder = orders.filter((order) => order.status === "pending")
console.log(pendingOrder)

