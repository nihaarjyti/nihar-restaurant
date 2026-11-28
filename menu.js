// MENU - yahi se menu badlo. Acode me edit karo, save karte hi menu update ho jayega.
// Naam, price (Rs), category aur veg/non-veg yaha se badlo. Naya item add karne ke liye ek line copy karo.

const MENU = [
  { id: 1, name: "Veg Biryani", price: 149, category: "Main Course", veg: true, desc: "Basmati rice, mix veg, raita ke saath" },
  { id: 2, name: "Chicken Biryani", price: 199, category: "Main Course", veg: false, desc: "Basmati rice, chicken, raita ke saath" },
  { id: 3, name: "Paneer Butter Masala", price: 179, category: "Main Course", veg: true, desc: "Paneer, tomato-butter gravy" },
  { id: 4, name: "Butter Naan", price: 49, category: "Breads", veg: true, desc: "Tandoor butter naan" },
  { id: 5, name: "Chicken Curry", price: 189, category: "Main Course", veg: false, desc: "Home style chicken curry" },
  { id: 6, name: "Veg Fried Rice", price: 129, category: "Main Course", veg: true, desc: "Veg fried rice, schezwan sauce" },
  { id: 7, name: "Masala Dosa", price: 99, category: "South Indian", veg: true, desc: "Crispy dosa, aloo masala, chutney" },
  { id: 8, name: "Cold Drink", price: 40, category: "Drinks", veg: true, desc: "Chilled cold drink 750ml" },
  { id: 9, name: "Masala Chai", price: 30, category: "Drinks", veg: true, desc: "Adrak wali chai" },
  { id: 10, name: "Gulab Jamun (2 pc)", price: 59, category: "Dessert", veg: true, desc: "Garam gulab jamun" },
];

const RESTAURANT_NAME = "Nihar Restaurant";
const TABLE_COUNT = 10; // Kitne tables hain - yaha number badlo
