const messyCart = [
  { title: "Wireless Mouse", price: 2499, quantity: 2 },
  { title: "Mechanical Keyboard", price: 8500, quantity: 1 },
  { title: "Broken Charger", price: -500, quantity: 2 },
  { title: "Mystery Item", price: undefined, quantity: 3 },
  { title: "USB-C Cable", price: 799, quantity: 3 },
  { title: "Power Bank", price: 4500, quantity: 1 },
  { title: 12345, price: "free", quantity: "many" },
  { title: "LED Desk Lamp", price: 1800, quantity: 1 },
  { title: "Notebook", price: 250, quantity: 5 },
  { title: "USB Hub", price: 2500, quantity: undefined },
  { title: "Water Bottle", price: 950, quantity: 2 },
  { title: "Phone Case", price: 1200, quantity: 1 },
  { title: "", price: 1500, quantity: 2 },
  { title: "Bluetooth Speaker", price: 5500, quantity: 2 },
  { title: undefined, price: 2000, quantity: 1 },
  { title: "Old Keyboard", price: 3000, quantity: -1 },
  { title: "Screen Protector", price: 450, quantity: 4 },
  { title: "Laptop Stand", price: 3200, quantity: 2 },
  { title: "Gaming Headset", price: 6200, quantity: 1 },
  { title: "   ", price: -100, quantity: -5 },
];

const trashFilter = (cart) => {
  return cart.filter((item) => {
    return (
      typeof item.title === "string" &&
      item.title.trim() !== "" &&
      typeof item.price === "number" &&
      item.price > 0 &&
      Number.isFinite(item.price) &&
      typeof item.quantity === "number" &&
      item.quantity > 0 &&
      Number.isFinite(item.quantity)
    );
  });
};

const validItems = trashFilter(messyCart);

const cartBreakdown = validItems.map((item) => {
  return {
    ...item,
    totalExTax: item.price * item.quantity,
    totalInTax: Math.round(item.price * item.quantity * 1.05),
  };
});

const couponCheck = (coupon = "zero") => coupon.toLowerCase() === "save10";

const masterCart = (cart, coupon) => {
  let mCart = {};
  mCart.items = [...cart];
  const totalItemCostExTax = cart.reduce(
    (totalItemCostExTax, item) => (totalItemCostExTax += item.totalExTax),
    0,
  );
  const totalItemsTax = cart.reduce(
    (totalItemCostTax, item) =>
      (totalItemCostTax += item.totalInTax - item.totalExTax),
    0,
  );
  const totalItemCostInTax = totalItemCostExTax + totalItemsTax;
  mCart.totalItemCostExTax = totalItemCostExTax;
  mCart.totalItemTax = totalItemsTax;
  const discount = couponCheck(coupon) ? totalItemCostExTax * 0.1 : 0;
  mCart.totalItemCostInTax = totalItemCostInTax;
  mCart.discount = discount;
  mCart.priceToPay = totalItemCostExTax - discount + totalItemsTax;
  return mCart;
};

const CheckoutCart = masterCart(cartBreakdown, "save10");

(() => {
  console.log("==== Recept ====");
  console.log("Items: ");
  const itemsTable = CheckoutCart.items.map((item) =>
    console.log(`${item.quantity} x ${item.title}`),
  );
  console.log(
    `Total Cost (ex. tax): $${CheckoutCart.totalItemCostExTax}`,
  );
  console.log(`Discount: \t\t\t\t\t$${CheckoutCart.discount}`);
  console.log(`Taxes: \t\t\t\t\t\t\t$${CheckoutCart.totalItemTax}`);
  console.log(`Price to Pay: \t\t\t$${CheckoutCart.priceToPay}`);
})();
