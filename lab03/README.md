# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Thanaphat kongchuen |
| **Nickname** | Auto |
| **Student ID** | 692115018 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](screenshot.png)

## What I learned today

`fetch` needs `await` twice because the first one gets the server response and the second one (`res.json()`) reads the actual data. When waiting for the data, the page shows `"Loading menu…"`, and when it fails (like HTTP 500), it shows an error message instead.

## AI-use statement

Yes, I used Gemini to help explain the tasks, fix bugs, and check my code and README, and I tested everything myself.
