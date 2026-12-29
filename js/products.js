// =====================================================
// PRODUCTS SOLD ONLINE (AMAZON)
//
// The "Buy online" section on the For Buyers page is HIDDEN
// until a product below has  show: true  AND a real Amazon link.
//
// To turn a product on:
//   1. Put its photo in images/products/ (under 300KB, lowercase name, no spaces).
//   2. Fill in the lines below.
//   3. Paste the Amazon link. It must start with https://
//   4. Change  show: false  to  show: true
//
// Do not write prices here. The price is on Amazon.
// =====================================================

const PRODUCTS = [
  {
    show: false,
    name: "Product name 1",
    nameEs: "Nombre del producto 1",
    text: "One short line about what it does.",
    textEs: "Una línea corta sobre lo que hace.",
    photo: "images/products/product-1.jpg",
    amazon: ""
  },
  {
    show: false,
    name: "Product name 2",
    nameEs: "Nombre del producto 2",
    text: "One short line about what it does.",
    textEs: "Una línea corta sobre lo que hace.",
    photo: "images/products/product-2.jpg",
    amazon: ""
  }
];
