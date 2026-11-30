// INFO I210 — Practical 2 reference solution (instructor only)

const cards = [
    { name: "Emberfox", type: "fire", rarity: "common", value: 2 },
    { name: "Blazehorn", type: "fire", rarity: "legendary", value: 40 },
    { name: "Tidepup", type: "water", rarity: "common", value: 3 },
    { name: "Coralynx", type: "water", rarity: "rare", value: 12 },
    { name: "Sproutle", type: "grass", rarity: "common", value: 1 },
    { name: "Thornback", type: "grass", rarity: "rare", value: 10 },
    { name: "Voltmouse", type: "electric", rarity: "common", value: 4 },
    { name: "Stormwing", type: "electric", rarity: "legendary", value: 50 }
];

// Step 3: lookup object (no if/else needed to get the stars)
const rarityStars = {
    common: "★",
    rare: "★★",
    legendary: "★★★"
};

// Step 6: load the binder from localStorage (or start empty)
let binder = JSON.parse(localStorage.getItem("binder")) || [];

const cardsEl = document.getElementById("cards");
const binderEl = document.getElementById("binder");
const summaryEl = document.getElementById("summary");
const filterEl = document.getElementById("typeFilter");
const messageEl = document.getElementById("packMessage");

// Step 2: build one card element
function makeCard(card) {
    const div = document.createElement("div");
    div.className = "card " + card.type;
    div.innerHTML = `
        <h3>${card.name}</h3>
        <p>${card.type}</p>
        <p>${rarityStars[card.rarity]}</p>
        <p>$${card.value}</p>
    `;
    return div;
}

// Step 2: render a list into a container
function renderCards(list, container) {
    container.innerHTML = "";
    for (const card of list) {
        container.appendChild(makeCard(card));
    }
}

// Step 4: filter + summary
function showFiltered() {
    const type = filterEl.value;
    let visible = cards;
    if (type !== "all") {
        visible = cards.filter(card => card.type === type);
    }
    renderCards(visible, cardsEl);

    const total = visible.reduce((sum, card) => sum + card.value, 0);
    summaryEl.textContent = `Showing ${visible.length} cards worth $${total} total`;
}

// Step 6: save
function saveBinder() {
    localStorage.setItem("binder", JSON.stringify(binder));
}

// Step 5: open a pack
function openPack() {
    const index = Math.floor(Math.random() * cards.length);
    const pulled = cards[index];

    binder.push(pulled);
    saveBinder();
    renderCards(binder, binderEl);

    if (pulled.rarity === "legendary") {
        messageEl.textContent = `LEGENDARY PULL! You got ${pulled.name}!`;
        messageEl.className = "legendary";
    } else {
        messageEl.textContent = `You pulled ${pulled.name}.`;
        messageEl.className = "";
    }
}

function clearBinder() {
    binder = [];
    localStorage.removeItem("binder");
    renderCards(binder, binderEl);
    messageEl.textContent = "";
}

filterEl.addEventListener("change", showFiltered);
document.getElementById("openPack").addEventListener("click", openPack);
document.getElementById("clearBinder").addEventListener("click", clearBinder);

// Initial page load
showFiltered();
renderCards(binder, binderEl);
