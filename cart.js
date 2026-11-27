const MASTER_CATALOG = Object.freeze([
    { id: 101, title: "Apples", price: 3, inStock: true },
    { id: 102, title: "Oranges", price: 4, inStock: true },
    { id: 103, title: "Bananas", price: 2, inStock: true },
    { id: 104, title: "Strawberries", price: 6, inStock: false },
]);

const cart = [];

for (const product of MASTER_CATALOG) {
    if (product.id === 101 && product.inStock) {
        cart.push({ ...product, quantity: 2 });
    } else if (product.id === 103 && product.inStock) {
        cart.push({ ...product, quantity: 1 });
    }
}

let subtotal = 0;

for (const item of cart) {
    subtotal += item.price * item.quantity;
}

const couponCode = "SAVE10";
const isVipMember = true;

let discountAmount = 0;

if (couponCode === "SAVE10") {
    discountAmount = subtotal * 0.10;
} else if (couponCode === "VIP20" && isVipMember) {
    discountAmount = subtotal * 0.20;
} else {
    discountAmount = 0;
}

const shippingFee = isVipMember ? 0 : 15;

const finalTotal = subtotal - discountAmount + shippingFee;

console.log("=== FRUIT SHOP CHECKOUT ===");
console.log(`Subtotal: $${subtotal}`);
console.log(`Discount: -$${discountAmount}`);
console.log(`Shipping: $${shippingFee}`);
console.log(`Final Total: $${finalTotal}`);

console.log("\n=== CART ITEMS ===");

for (const item of cart) {
    console.log(`${item.title} | Quantity: ${item.quantity} | Price: $${item.price}`);
}

console.log("\n=== ARRAY METHODS ===");

console.log(cart.some(item => item.title === "Apples"));
console.log(cart.findIndex(item => item.title === "Apples"));
console.log(cart.slice(0, 1));

console.log("\n=== OBJECT PROPERTIES ===");

console.log(cart[0].title);
console.log(cart[0]["price"]);

const propertyName = "quantity";

console.log(cart[0][propertyName]);

console.log("\n=== REFERENCE TEST ===");

const cartCopy = [...cart];

cartCopy[0].price = 1;

console.log(cart[0].price);
console.log(cartCopy[0].price);

console.log("\n=== STRICT EQUALITY ===");

console.log(5 === 5);
console.log(5 === "5");
console.log(cart === cartCopy);

console.log("\n=== LOGICAL OPERATORS ===");

console.log(isVipMember || false);
console.log(isVipMember && cart.length > 0);

console.log("\n=== TRUTHY AND FALSY ===");

console.log(Boolean(cart));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));

console.log("\n=== TERNARY OPERATOR ===");

const cartStatus = cart.length > 0 ? "Cart is not empty" : "Cart is empty";

console.log(cartStatus);

console.log("\n=== SWITCH ===");

const orderStatus = "processing";

switch (orderStatus) {
    case "processing":
        console.log("Order is processing");
        break;

    case "shipped":
        console.log("Order has been shipped");
        break;

    case "delivered":
        console.log("Order delivered");
        break;

    default:
        console.log("Unknown order status");
}

console.log("\n=== FOR LOOP ===");

for (let i = 0; i < cart.length; i++) {
    console.log(cart[i].title);
}

console.log("\n=== WHILE LOOP ===");

let attempts = 0;

while (attempts < 3) {
    console.log(`Attempt ${attempts + 1}`);
    attempts++;
}

console.log("\n=== DO WHILE LOOP ===");

let counter = 0;

do {
    console.log(counter);
    counter++;
} while (counter < 2);

console.log("\n=== BREAK AND CONTINUE ===");

for (const product of MASTER_CATALOG) {
    if (!product.inStock) {
        continue;
    }

    if (product.id === 103) {
        break;
    }

    console.log(product.title);
}

console.log("\n=== OBJECT ENTRIES ===");

for (const [key, value] of Object.entries(cart[0])) {
    console.log(`${key} => ${value}`);
}

console.log("\n=== VERIFICATION TESTS ===");

const originalPrice = MASTER_CATALOG[0].price;

cart[0].price = 1;

const catalogUnmutated = MASTER_CATALOG[0].price === originalPrice;

console.log(
    catalogUnmutated
        ? "Test 1 Passed: Master catalog is safe."
        : "Test 1 FAILED: Master catalog was mutated!"
);

console.log(
    subtotal === 8
        ? "Test 2 Passed: Subtotal calculated accurately."
        : `Test 2 FAILED: Expected 8, got ${subtotal}`
);

console.log(
    discountAmount === 0.8 &&
    shippingFee === 0 &&
    finalTotal === 7.2
        ? "Test 3 Passed: Discount and shipping calculated correctly."
        : "Test 3 FAILED: Final total calculation incorrect."
);

console.log("\nVerification complete!");       