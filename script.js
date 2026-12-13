const stickersData = [
    { id: 1, name: "Yaatik Saha!", cat: "tounsi", catLabel: "🇹🇳 Tounsi", emoji: "☕", badge: "Tounsi 100%", price: 0.3, bg: "linear-gradient(135deg, #ffecd2, #fcb69f)" },
    { id: 2, name: "Chay Ma Yhem", cat: "tounsi", catLabel: "🇹🇳 Tounsi", emoji: "😎", badge: "Chill Tounsi", price: 0.3, bg: "linear-gradient(135deg, #a1c4fd, #c2e9fb)" },
    { id: 3, name: "Objectif Bac 2027", cat: "bac", catLabel: "📚 Bac & 9raya", emoji: "🎓", badge: "Nja7 nchallah", price: 0.3, bg: "linear-gradient(135deg, #84fab0, #8fd3f4)" },
    { id: 4, name: "Study Mode ON", cat: "bac", catLabel: "📚 Bac & 9raya", emoji: "📚", badge: "Focus ✨", price: 0.3, bg: "linear-gradient(135deg, #d4fc79, #96e6a1)" },
    { id: 5, name: "Sleepy Pink Cat", cat: "cats", catLabel: "🐱 Cats", emoji: "🐱", badge: "Meow~", price: 0.3, bg: "linear-gradient(135deg, #ff9a9e, #fecfef)" },
    { id: 6, name: "Cat With Coffee", cat: "cats", catLabel: "🐱 Cats", emoji: "🐈", badge: "Cute Mood", price: 0.3, bg: "linear-gradient(135deg, #fbc2eb, #a6c1ee)" },
    { id: 7, name: "Crescent Moon Glow", cat: "moon", catLabel: "🌙 Moon", emoji: "🌙", badge: "Dreamy", price: 0.3, bg: "linear-gradient(135deg, #a18cd1, #fbc2eb)" },
    { id: 8, name: "Starry Night Vibes", cat: "moon", catLabel: "🌙 Moon", emoji: "✨", badge: "Magic", price: 0.3, bg: "linear-gradient(135deg, #e0c3fc, #8ec5fc)" },
    { id: 9, name: "Saranghae Finger Heart", cat: "coreen", catLabel: "🫰 Coréen", emoji: "🫰", badge: "K-Cute", price: 0.3, bg: "linear-gradient(135deg, #ff9a9e, #fad0c4)" },
    { id: 10, name: "Strawberry Milk", cat: "coreen", catLabel: "🫰 Coréen", emoji: "🍓", badge: "딸기 우유", price: 0.3, bg: "linear-gradient(135deg, #ffdde1, #ee9ca7)" },
    { id: 11, name: "Jerry & Cheese", cat: "cartoon", catLabel: "🧀 Tom & Jerry", emoji: "🧀", badge: "Classic", price: 0.3, bg: "linear-gradient(135deg, #f6d365, #fda085)" },
    { id: 12, name: "Tom Funny Face", cat: "cartoon", catLabel: "🧀 Tom & Jerry", emoji: "🐭", badge: "Cartoon", price: 0.3, bg: "linear-gradient(135deg, #cfd9df, #e2ebf0)" }
];

let cart = [];
const grid = document.getElementById("stickers-grid");
const catButtons = document.querySelectorAll(".cat-btn");
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

function renderStickers(filter = "all") {
    grid.innerHTML = "";
    const filtered = filter === "all" ? stickersData : stickersData.filter(item => item.cat === filter);

    filtered.forEach(sticker => {
        const card = document.createElement("div");
        card.className = "sticker-card";
        card.innerHTML = `
            <div>
                <div class="sticker-art" style="background: ${sticker.bg};">
                    <div class="die-cut">
                        <span class="emoji">${sticker.emoji}</span>
                        <span class="mini-label">${sticker.badge}</span>
                    </div>
                </div>
                <span class="cat-tag">${sticker.catLabel}</span>
                <h3>${sticker.name}</h3>
            </div>
            <div class="price-row">
                <span class="price">${sticker.price.toFixed(3)} DT</span>
                <button class="add-btn" onclick="addToCart(${sticker.id})">+ Ajouter</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

catButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        catButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderStickers(btn.getAttribute("data-cat"));
    });
});

function addToCart(id) {
    const product = stickersData.find(s => s.id === id);
    cart.push(product);
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    cartCount.textContent = cart.length;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-msg">El panier mte3ek feragh tawa... Khtar des stickers cute ! ✨</p>`;
        cartTotalEl.textContent = "0.000 DT";
        return;
    }

    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${item.emoji} ${item.name} (${item.price.toFixed(3)} DT)</span>
            <button class="remove-item" onclick="removeFromCart(${index})">X</button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalEl.textContent = total.toFixed(3) + " DT";
}

document.getElementById("open-cart").addEventListener("click", () => cartModal.classList.add("open"));
document.getElementById("close-cart").addEventListener("click", () => cartModal.classList.remove("open"));

document.getElementById("copy-order").addEventListener("click", () => {
    if (cart.length === 0) return alert("Zid stickers lel panier qbal!");
    const list = cart.map(i => `- ${i.name}`).join("\n");
    const text = `Aslema StickersHkaya! Nheb n3addi commande:\n${list}\nTotal: ${cartTotalEl.textContent}`;
    navigator.clipboard.writeText(text);
    alert("Commande copiée ! Emchi lel Instagram, TikTok walla Facebook w a3mel Coller (Ctrl+V) fi message ✨");
});

renderStickers();