# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | Thanaphat kongchuen |
| **Nickname** | Auro |
| **Student ID** | 692115018 |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| _add one row for each of your routes_ | | |

## Screenshot

_Take a screenshot of your /menu page: save it as `screenshot.png` in lab05 and it shows here._

![My Kad Café menu page](screenshot.png)

## What I learned today
- Server-side rendering with Express and EJS (`res.render`, `<%= %>`, `<% %>`, `<%- include() %>`).
- Route ordering so `/about` and `/menu/:id` work ahead of the catch-all 404 middleware.

## AI-use statement

Used AI to structure EJS templates and explain route/error behavior; reviewed and verified every line locally with `npm test` and browser checks.
