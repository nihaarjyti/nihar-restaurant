// MENU - edit the menu here. Edit in Acode; the menu updates as soon as you save.
// Change the name, price (Rs), category and veg/non-veg here. To add a new item, copy one line.
// NOTE: the customer menu (index.html) reads its dishes from here,
// so this is the only place you need to edit. Images are from Unsplash.

const MENU = [
  { id: 1, name: "Chicken Burger", price: 149, category: "Non-Veg", veg: false, desc: "Juicy chicken burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
  { id: 2, name: "French Fries", price: 89, category: "Veg", veg: true, desc: "Crispy golden fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500" },
  { id: 3, name: "Chicken Pizza", price: 249, category: "Non-Veg", veg: false, desc: "Loaded chicken pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
  { id: 4, name: "Paneer Pizza", price: 219, category: "Veg", veg: true, desc: "Fresh paneer and cheese", image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500" },
  { id: 5, name: "Cold Coffee", price: 99, category: "Drinks", veg: true, desc: "Chilled creamy coffee", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },
  { id: 6, name: "Chicken Biryani", price: 199, category: "Non-Veg", veg: false, desc: "Aromatic chicken biryani", image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500" },
];

const RESTAURANT_NAME = "Nihar Restaurant";
const TABLE_COUNT = 10; // How many tables there are - change the number here
