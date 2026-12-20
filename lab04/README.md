# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Thanaphat kongchuen |
| **Nickname** | Auto |
| **Student ID** | 692115018 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/shop` | 200, the shop |
| GET /api/hello	| 200, greeting message |
|GET /	| 200, static files from public/ |
|GET /api/shop |	200, the shop info |
|GET /api/menu	| 200, all menu items (or filter with ?category=) |
|GET /api/menu/:id |	200, one item (404 if not found) |
|POST /api/orders |	201, new order (400 if wrong item or qty) |
|GET /api/orders	| 200, all orders |
|DELETE /api/orders/:id	| 204, deletes order (404 if not found)|

## Screenshot

_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._

![My Kad Café order page](Screenshot.png)

## What I learned today

400 means the user sent bad data (like a wrong itemId or qty less than 1), while 404 means the page or item does not exist. Orders disappear when the server restarts because they are only saved in memory, not in a database.

## AI-use statement

Used Gemini to help check my code and fix Git commands. I tested the code and understand how it works.
