// 1️⃣ Add a "fullName" property by combining firstName and lastName
const users = [
  { firstName: "John", lastName: "Doe" },
  { firstName: "Jane", lastName: "Smith" },
  { firstName: "Mike", lastName: "Taylor" },
];
const fullName = users.map(
  (fullName) => `${fullName.firstName} ${fullName.lastName}`
);
// console.log(fullName);
// 2️⃣ Convert all prices from USD to BDT (1 USD = 120 BDT)
const products = [
  { name: "Laptop", priceUSD: 1000 },
  { name: "Phone", priceUSD: 500 },
  { name: "Tablet", priceUSD: 300 },
];
const convertedPrice = products.map((product) => product.priceUSD * 120);
console.log(convertedPrice);
// 3️⃣ Format each event date into "DD-MM-YYYY"
const events = [
  { title: "Conference", date: "2025-08-14" },
  { title: "Webinar", date: "2025-09-01" },
  { title: "Hackathon", date: "2025-12-25" },
];

// 4️⃣ Add a "discountedPrice" property using price and discount%
const saleItems = [
  { name: "TV", price: 50000, discount: 10 },
  { name: "Fridge", price: 80000, discount: 15 },
  { name: "Washing Machine", price: 40000, discount: 5 },
];
const discountedPrice = saleItems.map(
  (discountedPrice) =>
    discountedPrice.price -
    (discountedPrice.price * discountedPrice.discount) / 100
);
console.log(discountedPrice);
// 5️⃣ Create a new array showing only the names of all product variants
const storeProducts = [
  { name: "T-Shirt", variants: [{ color: "Red" }, { color: "Blue" }] },
  { name: "Shoes", variants: [{ color: "Black" }, { color: "White" }] },
];
const productVarients = storeProducts.map((productVarients) =>
  productVarients.variants.map((color) => color.color)
);
console.log(productVarients);
// 6️⃣ For each student, calculate total marks from multiple subjects
const students = [
  { name: "Rafi", marks: { math: 80, english: 75, science: 90 } },
  { name: "Nadia", marks: { math: 60, english: 85, science: 70 } },
  { name: "Hasan", marks: { math: 50, english: 55, science: 65 } },
];
const studentResults = students.map((student) => {
  let total =
    student.marks.math + student.marks.english + student.marks.science;
  return `${student.name} : ${total}`;
});
console.log(studentResults);
// 7️⃣ Generate short usernames from email (everything before @)
const members = [
  { email: "alice@example.com" },
  { email: "bob@domain.com" },
  { email: "charlie@company.org" },
];
const userName = members.map((userName) => userName.email.split("@")[0]);
console.log(userName);
// 8️⃣ Add "ageGroup" property: child (<13), teen (13–19), adult (20+)
const people = [
  { name: "Tom", age: 10 },
  { name: "Sara", age: 16 },
  { name: "David", age: 25 },
  { name: "Hom", age: 32 },
  { name: "Jara", age: 13 },
  { name: "Mavid", age: 21 },
  { name: "Jom", age: 19 },
  { name: "Fara", age: 11 },
  { name: "Dravid", age: 35 },
];
const ageGroup = people.map((ageGroup) => {
  if (ageGroup.age <= 13)
    return `Name: ${ageGroup.name}, Age: ${ageGroup.age}, Age Group: Child`;
  if (ageGroup.age > 13 && ageGroup.age <= 19)
    return `Name: ${ageGroup.name}, Age: ${ageGroup.age}, Age Group: Teen`;
  if (ageGroup.age >= 20)
    return `Name: ${ageGroup.name}, Age: ${ageGroup.age}, Age Group: Adult`;
});
console.log(ageGroup);
// 9️⃣ For each order, create a tracking message: "Order #id is status"
const orders = [
  { id: 101, status: "shipped" },
  { id: 102, status: "pending" },
  { id: 103, status: "pending" },
];
const orderTracing = orders.map((order) => {
  if (order.status === "shipped") return `Order ${order.id} is ${order.status}`;
  if (order.status === "pending") return `Order ${order.id} is ${order.status}`;
  if (order.status === "delivered")
    return `Order ${order.id} is ${order.status}`;
});
console.log(orderTracing);
// 🔟 Create a new array showing name and how many variants are in stock
const fashionProducts = [
  { name: "Jacket", variants: [{ stock: 2 }, { stock: 0 }, { stock: 3 }] },
  { name: "Hat", variants: [{ stock: 1 }, { stock: 1 }] },
  { name: "Scarf", variants: [{ stock: 0 }, { stock: 0 }] },
];
const varients = fashionProducts.map((product) => {
  let totalStock = 0;
  const allStock = product.variants.map((stock) => (totalStock += stock.stock));
  return `${product.name} Stock: ${totalStock}`;
});
console.log(varients);
