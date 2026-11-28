# Nihar Restaurant — QR Ordering (Acode + GitHub + Firebase)

Customer table QR scan kare → menu khule → order kare → Reception Dashboard (`admin.html`) pe live order aaye table number ke saath.

## Files
- `index.html` — Customer menu + order page (?table=1)
- `admin.html` — Reception dashboard, live orders, sound on new order
- `qr.html` — Har table ke liye QR banao + print karo
- `menu.js` — Menu yahi se badlo (naam, price, category)
- `firebase-config.js` — Firebase config yaha paste karo
- `firestore.rules` — Firestore rules
- `style.css` — Design

## Step 1 — Firebase (nihar-restaurant)
1. Firebase Console > project `nihar-restaurant` kholo
2. Build > Firestore Database > Create database > Start in test mode
3. Project Settings > Your apps > Web app (</>) banao > firebaseConfig copy karo
4. `firebase-config.js` me paste karo (apiKey, senderId, appId)
5. Firestore Rules me `firestore.rules` wala code paste karo, Publish karo

## Step 2 — GitHub
Repo name: `nihar-restaurant`
Is folder ke saare files GitHub repo me push karo. Acode me GitHub se clone karke kholo, edit karo.

## Step 3 — Hosting (free)
Firebase Hosting ya GitHub Pages pe deploy karo. Hosting link milega jaise:
`https://nihar-restaurant.web.app/`
Fir `qr.html` me wahi link dalo, QR banao, print karke har table pe chipka do.

## Acode me kaise chalaye
Acode > Open folder > ye project folder kholo > `index.html` preview karo.
Menu badalna ho to sirf `menu.js` edit karo.

## Test karne ka tareeka
1. `index.html?table=3` kholo, ek item order karo
2. `admin.html` kholo — Table 3 ka order turant dikhna chahiye
