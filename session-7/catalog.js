const FEATURED_PRODUCT = {
  id: "item-908",
  name: "Nova Smart Watch",
  category: "Smart Accessories",
  description: "A modern smartwatch featuring fitness tracking, heart rate monitoring, and a long-lasting battery.",
  price: 189.50,
  discount: 15,
  stock: 3,
  isFeatured: true,
  currency: "USD"
};

function calculateDiscountedPrice(price, discount = 0) {
  if (discount === 0) {
    return price;
  }

  const result = price - (price * discount / 100);
  return Number(result.toFixed(2));
}

function displayPrice(value, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency
  }).format(value);
}

function inventoryMessage(quantity) {
  if (quantity === 0) {
    return "Currently Unavailable";
  } else if (quantity <= 5) {
    return `Hurry! Only ${quantity} items remaining`;
  } else {
    return `${quantity} products available`;
  }
}

function displayProduct(product) {
  const productCard = document.querySelector("#hero-product-card");

  if (!productCard) {
    console.error("Unable to locate product card.");
    return;
  }

  const productName = productCard.querySelector("#product-title");
  const productCategory = productCard.querySelector("#product-category");
  const productDescription = productCard.querySelector("#product-description");
  const productPrice = productCard.querySelector("#current-price");
  const oldPrice = productCard.querySelector("#original-price");
  const productBadge = productCard.querySelector("#product-badge");
  const stockInfo = productCard.querySelector("#inventory-status");
  const imageCaption = productCard.querySelector("#product-img-label");

  const discountedPrice = calculateDiscountedPrice(
    product.price,
    product.discount
  );

  const currentPriceText = displayPrice(
    discountedPrice,
    product.currency
  );

  const originalPriceText = displayPrice(
    product.price,
    product.currency
  );

  const availabilityText = inventoryMessage(product.stock);

  if (productName) productName.textContent = product.name;
  if (productCategory) productCategory.textContent = product.category;
  if (productDescription) productDescription.textContent = product.description;
  if (productPrice) productPrice.textContent = currentPriceText;
  if (imageCaption) imageCaption.textContent = product.name;

  const discounted = product.discount > 0;
  const unavailable = product.stock === 0;

  if (oldPrice) {
    oldPrice.textContent = discounted ? originalPriceText : "";
    oldPrice.classList.toggle("is-discounted", discounted);
  }

  if (productBadge) {
    productBadge.classList.toggle(
      "badge-sale",
      discounted && !unavailable
    );

    productBadge.classList.toggle(
      "badge-out-of-stock",
      unavailable
    );

    if (unavailable) {
      productBadge.textContent = "Sold Out";
    } else if (discounted) {
      productBadge.textContent = `${product.discount}% Discount`;
    } else if (product.stock <= 5) {
      productBadge.textContent = "Limited Stock";
    } else {
      productBadge.textContent = "";
    }
  }

  if (stockInfo) {
    stockInfo.textContent = availabilityText;

    stockInfo.classList.toggle(
      "low-stock",
      product.stock > 0 && product.stock <= 5
    );
  }

  productCard.classList.toggle(
    "card-highlight",
    product.isFeatured === true
  );
}

displayProduct(FEATURED_PRODUCT);

console.log("--- Product Catalog Tests ---");

console.assert(
  calculateDiscountedPrice(200, 10) === 180,
  "Discount calculation error"
);

console.assert(
  calculateDiscountedPrice(75, 0) === 75,
  "Default discount test failed"
);

console.assert(
  displayPrice(35.5) === "$35.50",
  "Currency formatting error"
);

console.assert(
  inventoryMessage(0) === "Currently Unavailable",
  "Unavailable inventory test failed"
);

console.assert(
  inventoryMessage(2).includes("Only 2"),
  "Limited inventory test failed"
);

console.log("Verification finished!");