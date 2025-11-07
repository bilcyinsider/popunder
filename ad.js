
<script>
// === CONFIG ===
const POPUNDER_URLS = [
  "https://animemolt.com/",
  "https://vibejav.com/"
];
const MAX_POPUNDERS = 2;           // per 2 hours
const INTERVAL_MS = 30 * 1000;     // 30 seconds between popunders
const RESET_HOURS = 2;             // reset time window

// === STORAGE KEYS ===
const KEY_COUNT = "am_pop_count";
const KEY_LAST = "am_pop_last";
const KEY_RESET = "am_pop_reset";

function now() { return Date.now(); }

function resetIfExpired() {
  const resetTime = localStorage.getItem(KEY_RESET);
  if (!resetTime || now() > Number(resetTime)) {
    localStorage.setItem(KEY_COUNT, 0);
    localStorage.setItem(KEY_RESET, now() + RESET_HOURS * 60 * 60 * 1000);
  }
}

function canPopUnder() {
  resetIfExpired();
  const count = Number(localStorage.getItem(KEY_COUNT)) || 0;
  const last = Number(localStorage.getItem(KEY_LAST)) || 0;
  return count < MAX_POPUNDERS && now() - last > INTERVAL_MS;
}

function triggerPopUnder() {
  if (!canPopUnder()) return;
  const targetUrl = POPUNDER_URLS[Math.floor(Math.random() * POPUNDER_URLS.length)];
  const win = window.open(targetUrl, "_blank");
  if (win) {
    win.blur();
    window.focus();
    localStorage.setItem(KEY_COUNT, Number(localStorage.getItem(KEY_COUNT) || 0) + 1);
    localStorage.setItem(KEY_LAST, now());
  }
}

// === EVENT TRIGGER ===
document.addEventListener("click", function() {
  triggerPopUnder();
});
</script>
