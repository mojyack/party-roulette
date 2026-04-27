const cards = [
    "dummy-1",
    "dummy-2",
    "dummy-3",
];

const box           = document.getElementById("box");
const overlay       = document.getElementById("overlay");
const pickedContent = document.getElementById("picked-card-content");
const selectBtn     = document.getElementById("select-btn");
const returnBtn     = document.getElementById("return-btn");
const selectedItems = document.getElementById("selected-items");

let remaining  = cards.map((value, id) => ({id, value}));
let pickedEl   = null;
let pickedCard = null;

function randomPosition() {
    const boxRect = {w : 360, h : 280};
    const cardW = 60, cardH = 80;
    const x   = Math.random() * (boxRect.w - cardW - 8) + 4;
    const y   = Math.random() * (boxRect.h - cardH - 8) + 4;
    const rot = (Math.random() - 0.5) * 60;
    return {x, y, rot};
}

function renderBox() {
    box.innerHTML = "";
    remaining.forEach(card => {
        const el           = document.createElement("div");
        el.className       = "card";
        el.textContent     = "?";
        const {x, y, rot}  = randomPosition();
        el.style.left      = x + "px";
        el.style.top       = y + "px";
        el.style.transform = `rotate(${rot}deg)`;
        el.dataset.id      = card.id;
        el.addEventListener("click", () => pick(card, el));
        box.appendChild(el);
    });
}

function pick(card, el) {
    if(pickedCard) return;
    pickedCard                = card;
    pickedEl                  = el;
    pickedContent.textContent = card.value;
    overlay.classList.remove("hidden");
}

selectBtn.addEventListener("click", () => {
    remaining      = remaining.filter(c => c.id !== pickedCard.id);
    const li       = document.createElement("li");
    li.textContent = pickedCard.value;
    selectedItems.appendChild(li);
    closeOverlay();
    renderBox();
});

returnBtn.addEventListener("click", () => {
    closeOverlay();
    renderBox();
});

function closeOverlay() {
    overlay.classList.add("hidden");
    pickedCard = null;
    pickedEl   = null;
}

renderBox();
