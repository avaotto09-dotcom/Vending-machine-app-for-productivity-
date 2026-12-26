// 1. TASK POOLS BY LEVEL (1 = Easy, 2 = Medium, 3 = Hard)
const taskPools = {
  1: [
    "Read 1 chapter of a book",
    "Tidy desk for 10 mins",
    "Pray for 20 mins",
    "Learn 10 new vocab words",
    "Tidy room"
  ],
  2: [
    "Study for 1 hour",
    "Clean my room",
    "Do my workout",
    "Walk the dog",
    "Read for 1 hour"
  ],
  3: [
    "Study for 2 hours",
    "Finish a whole book",
    "Deep clean bedroom",
    "Study a chapter of the Bible"
  ]
};

// 2. PRIZE TICKET POOL (Unlocks every 10 points earned)
const prizePool = [
  "BONUS 30M SCROLL PASS",
  "ICED MATCHA / DRINK TREAT",
  "1 GUILT-FREE ANIME EPISODE",
  "NEW STICKER SHEET REWARD",
  "SKIP 1 LEVEL-1 TASK"
];

// 3. OC ASCII ROSTER FOR THE TICKET STUB
const ocAsciiRoster = [
  [
    "૮⸝⸝> ﻌ <⸝⸝ა"
  ].join("\n"),
  [
    "𐔌՞. .՞𐦯"
  ].join("\n"),
  [
  "૮˶- ﻌ -˶ა⌒)ᦱ"
  ].join("\n")
];

// 4. OC STICKER FILES
const ocStickers = [
  "stickers/oc1.jpeg",
  "stickers/oc2.jpeg",
  "stickers/oc3.jpeg",
  "stickers/oc4.jpeg",
  "stickers/oc5.jpeg",
  "stickers/oc6.jpeg",
  "stickers/oc7.jpeg",
  "stickers/oc8.jpeg",
  "stickers/oc9.jpeg",
  "stickers/oc10.jpeg",
  "stickers/oc11.jpeg",
  "stickers/oc12.jpeg",
  "stickers/oc13.jpeg",
  "stickers/oc14.jpeg",
  "stickers/oc15.jpeg",
  "stickers/oc16.jpeg",
  "stickers/oc17.jpeg",
  "stickers/oc18.jpeg",
  "stickers/oc19.jpeg",
  "stickers/oc20.jpeg",
  "stickers/oc21.jpeg",
  "stickers/oc22.jpeg",
];

// 5. GRAB ELEMENTS & LOAD SAVED POINTS / MONTHLY COUNT
const buttons = document.querySelectorAll(".my-btn");
const confirmBtn = document.getElementById("confirm-btn");
const receiptOutput = document.getElementById("receipt-output");
const pointsHud = document.getElementById("points-hud");

const POINTS_PER_TICKET = 10;
let totalPoints = Number(localStorage.getItem("vending_points") || 0);

function updatePointsHud() {
  const progress = totalPoints % POINTS_PER_TICKET;
  pointsHud.textContent = `Points: ${totalPoints} pts (${progress}/${POINTS_PER_TICKET} to next Ticket)`;
}
updatePointsHud();

// 6. TOGGLE SELECTION ON EACH VENDING BUTTON
buttons.forEach(function(btn) {
  btn.addEventListener("click", function() {
    btn.classList.toggle("selected");
  });
});

function getRandomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]; 
}

function getFormattedDateTime() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `At: ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}<br>${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function incrementMonthlyItems(count) {
  const now = new Date();
  const key = `vending_month_${now.getFullYear()}_${now.getMonth() + 1}`;
  const updated = Number(localStorage.getItem(key) || 0) + count;
  localStorage.setItem(key, updated);
  return updated;
}

// 7. SLIDE OUT ATTACHED TICKET + RECEIPT ON CONFIRM
confirmBtn.addEventListener("click", function() {
  const selectedButtons = document.querySelectorAll(".my-btn.selected");

  if (selectedButtons.length === 0) {
    receiptOutput.innerHTML = "<p>Pick at least 1 item first!</p>";
    return;
  }

  let itemsHTML = "";
  let costsHTML = "";
  let earnedPointsThisPull = 0;

  selectedButtons.forEach(function(btn) {
    const itemName = btn.querySelector("span").textContent;
    const itemLevel = Number(btn.getAttribute("data-level")) || 1;
    const pool = taskPools[itemLevel] || taskPools[1];
    const randomCost = getRandomFrom(pool);

    earnedPointsThisPull += itemLevel;

    itemsHTML += `
      <div class="receipt-row">
        <span>${itemName}</span>
        <span>level ${itemLevel}</span>
      </div>`;
    costsHTML += `<div>${randomCost}</div>`;
  });

  // Check if crossing a 10-point milestone unlocks the PRIZE ticket
  const previousMilestones = Math.floor(totalPoints / POINTS_PER_TICKET);
  totalPoints += earnedPointsThisPull;
  localStorage.setItem("vending_points", totalPoints);
  updatePointsHud();

  const newMilestones = Math.floor(totalPoints / POINTS_PER_TICKET);
  const wonTicket = newMilestones > previousMilestones;

  const monthTotal = incrementMonthlyItems(selectedButtons.length);
  const randomOcAscii = getRandomFrom(ocAsciiRoster);
  const randomPrize = getRandomFrom(prizePool);

  // Build Black Dithered PRIZE Ticket HTML (attached flush to the top of the receipt)
  const ticketHTML = wonTicket ? `
    <div class="prize-ticket">
      <div class="ticket-main">
        <div class="ticket-header-row">
          <span>FOR ${totalPoints} AMOUNT OF POINTS,<br>YOU'VE WON...</span>
          <span style="text-align:right;">OR TRADE IN FOR<br>FOOD/OUTFIT FOR OC</span>
        </div>
        <div class="ticket-prize-row">
          <span class="prize-word">PRIZE</span>
          <div class="prize-blocks">
            <span class="prize-bars">▮▮▮▮</span>
            <span class="prize-reward-label">${randomPrize}</span>
          </div>
        </div>
      </div>
            <div class="ticket-stub">
        <pre class="ascii-oc-portrait">${randomOcAscii}</pre>
      </div>

    </div>
  ` : "";

  // Render the single connected strip sliding smoothly out of the slot
  receiptOutput.innerHTML = `
    <div class="print-strip">
      <img src="${ocStickers[0]}" alt="OC Sticker" class="oc-sticker sticker-top-right" onerror="this.style.display='none'">
      <img src="${ocStickers[1]}" alt="OC Sticker" class="oc-sticker sticker-mid-left" onerror="this.style.display='none'">
      <img src="${ocStickers[2]}" alt="OC Sticker" class="oc-sticker sticker-bottom-right" onerror="this.style.display='none'">

      ${ticketHTML}

      <div class="paper-receipt">
        <img src="reciept/jellyfish.png" alt="jellyfish" class="rcp-jellyfish-img">

        <div class="rcp-title-block">
          <h3>RECEIPT</h3>
          <div class="rcp-sub">YOU BOUGHT FROM</div>
          <div class="rcp-machine-name">The productivity<br>vending machine!</div>
          <div class="rcp-timestamp">${getFormattedDateTime()}</div>
        </div>

        <div class="rcp-dotted-line"></div>

        <div class="rcp-month-counter">
          You've bought a total of: ${monthTotal} amount<br>
          of things over this month
        </div>

        <div class="rcp-dotted-line"></div>

        <div class="rcp-items-wrapper">
          <img src="reciept/butterfly.png" alt="butterfly" class="rcp-butterfly-img">
          ${itemsHTML}
        </div>

        <div class="winged-divider">ʚ────────── ❀ ──────────ɞ</div>

        <div class="rcp-total-wrapper">
          <div class="rcp-total-label">Total:</div>
          <div class="rcp-cost-column">
            ${costsHTML}
          </div>
          <img src="reciept/flower.png" alt="flower" class="rcp-flower-img">
        </div>

        <div class="rcp-soundwave">◉ ||| || |||| | ||| || |||| ||</div>
      </div>
    </div>
  `;

  // Smoothly scroll down so you watch the strip slide out
  document.getElementById("receipt").scrollIntoView({ behavior: "smooth", block: "nearest" });

  // Clear selected buttons
  selectedButtons.forEach(function(btn) {
    btn.classList.remove("selected");
  });
});
