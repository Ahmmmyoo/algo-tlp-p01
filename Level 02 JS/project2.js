const messyCart = [
  { title: "Wireless Mouse", price: 24.99, quantity: 2 },
  { title: "Mechanical Keyboard", price: 850.0, quantity: 1 },
  { title: "Broken Charger", price: -500.345, quantity: 2 },
  { title: "Mystery Item", price: undefined, quantity: 3 },
  { title: "USB-C Cable", price: 799.99, quantity: 3 },
  { title: "Power Bank", price: 4499.99, quantity: 1 },
  { title: 12345, price: "free", quantity: "many" },
  { title: "LED Desk Lamp", price: 1803.54, quantity: 1 },
  { title: "Notebook", price: 250, quantity: 5 },
  { title: "USB Hub", price: 2500, quantity: undefined },
  { title: "Water Bottle", price: 950, quantity: 2 },
  { title: "Phone Case", price: 1200, quantity: 1 },
  { title: "", price: 1500, quantity: 2 },
  { title: "Bluetooth Speaker", price: 5500, quantity: 2 },
  { title: undefined, price: 2000, quantity: 1 },
  { title: "Old Keyboard", price: 300.0, quantity: -1 },
  { title: "Screen Protector", price: 450, quantity: 4 },
  { title: "Laptop Stand", price: 3200, quantity: 2 },
  { title: "Gaming Headset", price: 6200, quantity: 1 },
  { title: "   ", price: -100, quantity: -5 },
];

const isValidItem = (item) =>
  item !== null &&
  typeof item === "object" &&
  typeof item.title === "string" &&
  item.title.trim() !== "" &&
  typeof item.price === "number" &&
  Number.isFinite(item.price) &&
  item.price > 0 &&
  typeof item.quantity === "number" &&
  Number.isFinite(item.quantity) &&
  item.quantity > 0;

const cleanCart = (cart) => cart.filter(isValidItem);

const addLineTotals = (items, taxRate = 0.05) =>
  items.map((item) => {
    const totalExTax = item.price * item.quantity;
    const totalInTax = Math.round(totalExTax * (1 + taxRate) * 100) / 100;

    return { ...item, totalExTax, totalInTax };
  });

const couponCheck = (coupon = "") =>
  typeof coupon === "string" && coupon.trim().toLowerCase() === "save10";

const buildCheckout = (items, coupon) => {
  // Deriving all summary values from line totals avoids separate, drifting calculations.
  const subtotal = items.reduce((sum, item) => sum + item.totalExTax, 0);
  const total = items.reduce((sum, item) => sum + item.totalInTax, 0);
  const tax = total - subtotal;
  const discount = couponCheck(coupon)
    ? Math.round(subtotal * 0.1 * 100) / 100
    : 0;

  return {
    items,
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total: Math.round(total * 100) / 100,
    discount,
    amountDue: Math.round((total - discount) * 100) / 100,
  };
};

const formatMoney = (amount) => `$${amount.toFixed(2)}`;

const validItems = cleanCart(messyCart);
const cartBreakdown = addLineTotals(validItems);
const checkoutCart = buildCheckout(cartBreakdown, "save10");

const printReceipt = (checkout) => {
  console.log("==== Receipt ====");
  console.log("Items:");
  for (const item of checkout.items) {
    console.log(
      `  ${item.quantity} x ${item.title} — ${formatMoney(item.totalInTax)}`,
    );
  }
  console.log(`Subtotal (before tax): ${formatMoney(checkout.subtotal)}`);
  console.log(`Tax: ${formatMoney(checkout.tax)}`);
  console.log(`Discount: ${formatMoney(checkout.discount)}`);
  console.log(`Amount to pay: ${formatMoney(checkout.amountDue)}`);
};

printReceipt(checkoutCart);
