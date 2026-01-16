// ================== CART DATA ==================
let cart = [];

// ================== CATEGORY SWITCH ==================
function showCategory(id) {
    document.querySelectorAll('.category')
        .forEach(cat => cat.classList.remove('active'));

    const target = document.getElementById(id);
    if (target) target.classList.add('active');

    sendDiscordLog(
        "📂 מעבר קטגוריה",
        `קטגוריה: **${id}**`
    );
}

// ================== GANG SLOTS PRICE ==================
function updateGangPrice(select) {
    const priceSpan = select.parentElement.querySelector('.price');
    priceSpan.textContent = select.value + '.00 USD';

    sendDiscordLog(
        "📦 שינוי סלוטים",
        `נבחר: **${select.options[select.selectedIndex].text}**
מחיר: **${select.value}.00 USD**`
    );
}

// ================== GANG KG ==================
function updateGangKGPrice(select) {
    const priceSpan = select.parentElement.querySelector('.price');
    priceSpan.textContent = "USD " + Number(select.value).toFixed(2);

    sendDiscordLog(
        "⚖️ שינוי משקל גאנג",
        `נבחר: **${select.options[select.selectedIndex].text}**
מחיר: **${select.value} USD**`
    );
}

function addGangKGToCart(btn) {
    const select = btn.parentElement.querySelector("select");
    const price = Number(select.value);
    const label = select.options[select.selectedIndex].text;

    addToCart(`Gang KG ${label}`, price);
}

// ================== ADD TO CART ==================
function addToCart(name, price, giftTo = null) {
    const existing = cart.find(i => i.name === name && i.giftTo === giftTo);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1, giftTo });
    }

    renderCart();

    sendDiscordLog(
        "🛒 הוספה לעגלה",
        `מוצר: **${name}**
מחיר: **${price} USD**
${giftTo ? "🎁 מתנה ל: " + giftTo : ""}`
    );
}

function addToCartWithGift(btn, name, price) {
    addToCart(name, price);
}

// ================== REMOVE / CLEAR ==================
function removeItem(index) {
    const item = cart[index];
    item.qty--;
    if (item.qty <= 0) cart.splice(index, 1);

    renderCart();

    sendDiscordLog(
        "❌ הסרה מהעגלה",
        `מוצר: **${item.name}**`
    );
}

function clearCart() {
    cart = [];
    renderCart();

    sendDiscordLog(
        "🧹 עגלה נוקתה",
        "העגלה נוקתה ע״י המשתמש",
        15158332
    );
}

// ================== RENDER CART ==================
function renderCart() {
    const items = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    const countEl = document.getElementById("cart-count");

    items.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach((item, i) => {
        total += item.price * item.qty;
        count += item.qty;

        items.innerHTML += `
            <div class="cart-item">
                <b>${item.name}</b>
                <div>${item.qty} × ${item.price} USD</div>
                <button onclick="removeItem(${i})">−</button>
            </div>
        `;
    });

    totalEl.textContent = total.toFixed(2) + " USD";
    countEl.textContent = count;
}

// ================== CHECKOUT ==================
function goToDiscordCheckout() {
    if (!cart.length) return alert("❌ העגלה ריקה");

    document.getElementById("payment-modal").style.display = "flex";

    sendDiscordLog(
        "💳 מעבר לתשלום",
        `פריטים: **${cart.length}**
סה״כ: **${document.getElementById("cart-total").textContent}**`
    );
}

// ================== PAYMENTS ==================
function payPaypal() {
    sendDiscordLog("💙 PayPal", "המשתמש בחר PayPal");
    window.open("https://paypal.me/Eliavonetap");
}

function openBit() {
    sendDiscordLog("💳 Bit", "המשתמש בחר Bit");
    document.getElementById("bitModal").style.display = "flex";
}

function closeBit() {
    document.getElementById("bitModal").style.display = "none";
}

function closePayment() {
    document.getElementById("payment-modal").style.display = "none";
}

function openTicket(method) {
    sendDiscordLog(
        "🎫 פתיחת טיקט",
        `שיטת תשלום: **${method}**`
    );
    window.open("https://discord.gg/amYF7nDXvY");
}

// ================== RATING ==================
let selectedRating = 0;

function rateStore(r) {
    document.querySelectorAll("#storeStars span")
        .forEach((s, i) => s.classList.toggle("active", i < r));

    document.getElementById("storeRatingText")
        .textContent = `דירוג נוכחי: ${r} / 5`;

    sendDiscordLog("⭐ דירוג חנות", `דירוג: **${r} / 5**`, 15844367);
}

// ================== LOAD ==================
window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 600);

    sendDiscordLog("🚀 אתר נטען", "האתר נטען בהצלחה");
});