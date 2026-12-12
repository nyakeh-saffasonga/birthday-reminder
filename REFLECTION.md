# Birthday Reminder

## Part 1

* It should be in an **event handler**. Adding and deleting happen because the user clicked a button or submitted the form. Effects are for connecting to things outside React (like timers or `localStorage`), not for button clicks.

---

## Part 2

* **Prediction:** I will put `now` (set to `Date.now()`) in state so the page updates every second. Even with 5 birthdays, I only need **1 timer** because they all use the same current time.
* **StrictMode Proof:** When I refreshed with `<StrictMode>` on, the console showed `start`, `stop`, `start`, and then `tick` once every second. This proves my cleanup works because React started the timer, ran cleanup to stop it, and started a new one.
* **Deleting the Cleanup Line:** When I deleted `clearInterval(timer)` and refreshed, there were **2 ticks every second**. StrictMode ran the setup twice, so two timers ran at the same time. The countdown still looked right because both timers updated `now` with almost the exact same time, which makes this bug hard to spot unless you look at the console.

---

## Part 3

* **Prediction:** If I check `isToday` every second and show an alert every time it is true, the alert will pop up **86,400 times** (once a second for 24 hours).

| Test | What should happen | What happened |
| ---- | ---- | ---- |
| One birthday reaches its time | One alert, once | The yellow banner showed up once when the timer hit 0 and did not repeat. |
| Two birthdays set to the same minute | Both people are named; nothing is missed | Both banners showed up at the same time with both names. |
| Delete a birthday before its time | No alert for that person | No banner showed up because the birthday was already deleted. |
| Refresh the page after an alert fired | You decide, and justify it | The banner showed up again after a refresh. This is helpful because if someone refreshes before seeing it, they still get reminded. |

---

## Part 5

* **Computing countdowns during render:** At `src/App.jsx` (right before the `return`), I used **math with `getBirthdayStatus(b, now)` and `.sort()` during render** because the countdown and order come straight from `birthdays` and `now`. The alternative was **saving countdowns in state and updating them in a `useEffect`**, and I rejected it because that makes extra renders and is harder to keep right. I checked this by **reading the React walkthrough ("When not to use useEffect") and watching the timers count down smoothly**.
* **Using one interval for all birthdays:** At `src/App.jsx` (the `useEffect` with `setInterval` and `[]`), I used **one `setInterval` that updates `now` every second** because every birthday uses the same clock. The alternative was **giving each birthday its own `setInterval`**, and I rejected it because lots of timers waste memory and might not tick together. I checked this by **adding 5 birthdays and checking the console to make sure `"tick"` only printed once a second**.
* **Where the alert check lives and firing once:** At `src/App.jsx` (the `useEffect` with `[now, birthdays]` and `alertedIds = useRef([])`), I used **a separate `useEffect` and a `useRef` list to track which birthdays already alerted** because changing a ref does not cause extra renders, and keeping it separate keeps the timer code simple. The alternative was **using `window.alert()` without a ref**, and I rejected it because `window.alert()` freezes the page and stops the timers while open, and it would pop up every second. I checked this by **setting two birthdays for 1 minute from now and seeing both banners show up once while the clock kept running**.
* **Loading from `localStorage`:** At `src/App.jsx` (`useState(() => ...)`), I used **a function inside `useState` to load `localStorage` at the start** because it gets the saved list before any effects run. The alternative was **loading `localStorage` in a `useEffect`**, and I rejected it because StrictMode runs effects twice, so the save effect (`localStorage.setItem`) would overwrite my saved list with `[]` before the load effect ran. I checked this by **adding two birthdays, refreshing the page, and seeing both stay on the screen**.
