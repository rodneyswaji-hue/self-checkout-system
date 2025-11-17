import type { Product } from "../types";

export const products: Product[] = [
  { id: 1, name: "Milk 1L", price: 120, barcode: "123456789001", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOJDosJVsQj0P-kykfa-aGNX54PI-DMIhYEQ&s", category: "Dairy" },
  { id: 2, name: "Bread", price: 80, barcode: "123456789002", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-lFYOE32Uh-Z3Yw1ReW3YeQ2jRQJ2XFB7LQ&s", category: "Bakery" },
  { id: 3, name: "Rice 2kg", price: 300, barcode: "123456789003", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpPdhtmIH6XZbeG7TUXJM8mLqYhevokuxbrA&s", category: "Grains" },
  { id: 4, name: "Apple 1kg", price: 200, barcode: "123456789004", image: "https://freshnlocal.org.uk/cdn/shop/products/RedApples8.jpg?v=1644317063", category: "Produce" }
];
