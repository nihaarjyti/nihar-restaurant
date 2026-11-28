# Nihar Restaurant — QR Ordering (Acode + GitHub + Firebase)

A customer scans the table QR code → the menu opens → they place an order → the live order appears on the Reception Dashboard (`admin.html`) with the table number.

## Files
- `index.html` — Customer menu + order page (?table=1)
- `admin.html` — Reception dashboard, live orders, alarm on new orders, Accept/Reject, login (ID `admin`, password `nihar123` — change these in `admin.html`)
- `qr.html` — Generate + print a QR code for every table
- `menu.js` — Edit the menu here (name, price, category). This is the only place you need to edit.
- `firebase-config.js` — Firebase config
- `firestore.rules` — Firestore rules
- `style.css` — Design

## Step 1 — Firebase (nihar-restaurant)
1. Open the Firebase Console > project `nihar-restaurant`
2. Build > Firestore Database > Create database > Start in production mode, location asia-south1 (Mumbai)
3. Project Settings > Your apps > Web app (</>) > copy the firebaseConfig
4. Paste it into `firebase-config.js` (apiKey, senderId, appId)
5. Paste the code from `firestore.rules` into Firestore Rules and Publish it

## Step 2 — GitHub
Repo name: `nihar-restaurant`
Push all the files in this folder to the GitHub repo. In Acode, clone the repo from GitHub and open it to edit.

## Step 3 — Hosting (free)
Deployed on GitHub Pages (main branch, root). The live site is:
`https://nihaarjyti.github.io/nihar-restaurant/`
Open `qr.html`, check that the link matches, generate the QR codes, print them and stick one on every table.

## How to use it in Acode
Acode > Open folder > open this project folder > preview `index.html`.
To change the menu, edit only `menu.js`.

## How to test
1. Open `index.html?table=3`, order one item
2. Open `admin.html`, log in — the Table 3 order should appear right away
