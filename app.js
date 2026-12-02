let selectedCategory = "All";
let cart = [];

const REVIEWS_STORAGE_KEY = "colourcast_26_reviews";

function getSafeProducts() {
  if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
    return PRODUCTS;
  }
  return [];
}

// ६-अंकी पिनकोडवरून डिलिव्हरी झोन/चार्ज काढणारे सुरक्षित हेल्पर फंक्शन
function resolveShippingByPincode(rawPin) {
  const cleanPin = String(rawPin || "").replace(/\D/g, "").slice(0, 6);
  if (!/^\d{6}$/.test(cleanPin)) {
    return null;
  }

  if (typeof getDeliveryCharge === "function") {
    return getDeliveryCharge(cleanPin);
  }
  if (typeof calculateShippingByPincode === "function") {
    return calculateShippingByPincode(cleanPin);
  }
  return null;
}

function getSavedReviewsMap() {
  try {
    return JSON.parse(localStorage.getItem(REVIEWS_STORAGE_KEY) || "{}");
  } catch (e) {
    return {};
  }
}

function saveReviewsMap(map) {
  localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(map));
}

function getAllProductReviews(product) {
  const baseReviews = Array.isArray(product.customerReviews) ? product.customerReviews : [];
  const savedMap = getSavedReviewsMap();
  const extraReviews = Array.isArray(savedMap[product.id]) ? savedMap[product.id] : [];
  return [...baseReviews, ...extraReviews];
}

function getReviewCount(product) {
  const savedMap = getSavedReviewsMap();
  const extraCount = Array.isArray(savedMap[product.id]) ? savedMap[product.id].length : 0;
  return (Number(product.reviews) || 0) + extraCount;
}

function getProductImages(p) {
  if (!p || typeof p !== "object") return [];
  const rawList = Array.isArray(p.images) && p.images.length > 0
    ? p.images
    : (p.image ? [p.image] : []);
  return rawList.map(img => String(img || "").trim()).filter(Boolean);
}

function renderProducts() {
  const searchEl = document.getElementById("search-input");
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const query = searchEl ? searchEl.value.toLowerCase().trim() : "";
  const allProducts = getSafeProducts();

  if (allProducts.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-center text-red-600 py-10 text-sm font-semibold">products.js लोड झालेला नाही किंवा त्यात syntax एरर आहे. कृपया products.js तपासा.</p>`;
    return;
  }

  const filtered = allProducts.filter(p => {
    const title = String(p.title || "");
    const category = String(p.category || "");
    const matchCat = selectedCategory === "All" || category === selectedCategory;
    const matchSearch = title.toLowerCase().includes(query) || category.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-center text-gray-500 py-10 text-sm">No products found matching your search.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const price = Number(product.price) || 0;
    const mrp = Number(product.mrp) || price;
    const discount = mrp > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;
    const imgs = getProductImages(product);
    const firstImg = imgs[0] || "";
    const totalReviews = getReviewCount(product);

    return `
      <div onclick="openModal(${product.id})" class="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between">
        <div>
          <div class="w-full aspect-square bg-white p-1 flex items-center justify-center relative">
            ${firstImg
              ? `<img src="${firstImg}" alt="${product.title || ""}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" class="w-full h-full object-contain" />`
              : ""
            }
            <div style="display:${firstImg ? "none" : "flex"}" class="w-full h-full bg-gray-100 text-gray-500 text-[11px] font-medium items-center justify-center text-center p-2">
              Photo not found:<br/>${firstImg || "No image path"}
            </div>
          </div>
          <div class="p-2.5">
            <h3 class="text-xs sm:text-sm text-gray-700 font-medium line-clamp-2 leading-snug">${product.title || ""}</h3>

            <div class="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
              <span class="text-base sm:text-lg font-extrabold text-gray-900">₹${price}</span>
              <span class="text-xs text-gray-400 line-through">₹${mrp}</span>
              <span class="text-xs font-bold text-green-700">${discount}% off</span>
            </div>

            <div class="mt-1.5 flex items-center justify-between gap-1">
              <span class="inline-block bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                📍 Delivery by Location
              </span>
              ${imgs.length > 1 ? `<span class="text-[10px] font-semibold text-[#9F2089]">${imgs.length} photos</span>` : ""}
            </div>
          </div>
        </div>

        <div class="px-2.5 pb-2.5 flex items-center justify-between">
          <span class="bg-green-700 text-white text-[11px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
            ${product.rating || "4.8"} ★
          </span>
          <span class="text-[11px] text-gray-400">(${totalReviews})</span>
        </div>
      </div>
    `;
  }).join("");
}

function setCategory(cat) {
  selectedCategory = cat;
  document.querySelectorAll(".cat-btn").forEach(btn => {
    if (btn.textContent.includes(cat) || (cat === "All" && btn.textContent === "All Items")) {
      btn.className = "cat-btn px-3.5 py-1 rounded-full text-xs font-semibold border border-[#9F2089] bg-[#9F2089] text-white whitespace-nowrap";
    } else {
      btn.className = "cat-btn px-3.5 py-1 rounded-full text-xs font-semibold border border-gray-300 bg-white text-gray-700 whitespace-nowrap";
    }
  });
  renderProducts();
}

function applyTopPincode() {
  const topPinEl = document.getElementById("top-pincode");
  const pin = topPinEl ? topPinEl.value.replace(/\D/g, "").slice(0, 6) : "";
  if (topPinEl) topPinEl.value = pin;

  const msg = document.getElementById("top-pincode-msg");
  const zone = resolveShippingByPincode(pin);

  msg.classList.remove("hidden");
  if (!zone) {
    msg.textContent = "Please enter a valid 6-digit Indian pincode.";
    msg.className = "text-xs text-red-600 font-medium mt-1 px-1";
  } else {
    msg.textContent = `✓ Pincode ${pin}: ${zone.label}`;
    msg.className = "text-xs text-green-700 font-semibold mt-1 px-1";
    const checkoutPinEl = document.getElementById("checkout-pincode");
    if (checkoutPinEl) checkoutPinEl.value = pin;
    updateCartTotals();
  }
}

function selectModalImage(imgSrc, idx) {
  const mainImg = document.getElementById("modal-main-img");
  if (mainImg) mainImg.src = imgSrc;

  document.querySelectorAll(".modal-thumb").forEach((thumb, i) => {
    if (i === idx) {
      thumb.classList.remove("border-gray-200");
      thumb.classList.add("border-[#9F2089]");
    } else {
      thumb.classList.remove("border-[#9F2089]");
      thumb.classList.add("border-gray-200");
    }
  });
}

function openModal(id) {
  const p = getSafeProducts().find(item => item.id === id);
  if (!p) return;

  const price = Number(p.price) || 0;
  const mrp = Number(p.mrp) || price;
  const discount = mrp > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const gallery = getProductImages(p);
  const mainImg = gallery[0] || "";
  const reviewsList = getAllProductReviews(p);

  document.getElementById("modal-content").innerHTML = `
    <img id="modal-main-img" src="${mainImg}" class="w-full h-64 object-contain bg-gray-50 rounded-xl mb-2 border border-gray-100" />
    ${gallery.length > 1 ? `
      <div class="flex gap-2 overflow-x-auto pb-2 mb-2">
        ${gallery.map((imgSrc, idx) => `
          <img
            src="${imgSrc}"
            onclick="selectModalImage('${imgSrc}', ${idx})"
            class="modal-thumb w-16 h-16 object-contain bg-gray-50 rounded-lg border-2 ${idx === 0 ? "border-[#9F2089]" : "border-gray-200"} cursor-pointer shrink-0"
          />
        `).join("")}
      </div>
    ` : ""}

    <span class="text-xs font-semibold text-[#9F2089] uppercase">${p.category || "Art & Craft"}</span>
    <h2 class="text-base font-bold text-gray-900 mt-0.5">${p.title || ""}</h2>

    <div class="mt-2 flex items-baseline gap-2">
      <span class="text-2xl font-extrabold text-gray-900">₹${price}</span>
      <span class="text-sm text-gray-400 line-through">₹${mrp}</span>
      <span class="text-sm font-bold text-green-700">${discount}% OFF</span>
    </div>
    <p class="text-xs text-gray-500 mt-0.5">+ Delivery charges calculated at checkout based on your pincode</p>

    <div class="mt-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
      <h4 class="text-xs font-bold text-gray-800 uppercase mb-1.5">📦 What's Inside the Box:</h4>
      <ul class="text-xs text-gray-700 space-y-1 list-disc pl-4">
        ${(Array.isArray(p.whatsInside) ? p.whatsInside : []).map(item => `<li>${item}</li>`).join("")}
      </ul>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-2.5">
      <button onclick="addToCart(${p.id}, false)" class="border-2 border-[#9F2089] text-[#9F2089] font-bold py-2.5 rounded-lg text-sm">
        Add to Cart
      </button>
      <button onclick="addToCart(${p.id}, true)" class="bg-[#9F2089] text-white font-bold py-2.5 rounded-lg text-sm">
        Buy Now
      </button>
    </div>

    <div class="mt-5 border-t border-gray-200 pt-4">
      <h4 class="text-xs font-bold text-gray-800 uppercase mb-2">💬 Customer Reviews (${reviewsList.length})</h4>
      <div class="space-y-2 mb-3">
        ${reviewsList.length > 0
          ? reviewsList.map(rev => `
              <div class="bg-gray-50 p-2.5 rounded-lg border border-gray-200 text-xs">
                <div class="flex items-center justify-between font-bold text-gray-800">
                  <span>${rev.name} <span class="text-gray-400 font-normal">(${rev.city})</span></span>
                  <span class="text-green-700">${rev.stars}</span>
                </div>
                <p class="text-gray-600 mt-1">${rev.comment}</p>
              </div>
            `).join("")
          : `<p class="text-xs text-gray-500">अजून रिव्ह्यू नाहीत. खाली तुमचा अनुभव शेअर करा!</p>`
        }
      </div>

      <div class="bg-pink-50/70 p-3 rounded-lg border border-pink-200 space-y-2">
        <h5 class="text-xs font-bold text-[#9F2089]">✍️ Write a Review</h5>
        <div class="grid grid-cols-2 gap-2">
          <input type="text" id="rev-name" placeholder="तुमचे नाव*" class="border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white" />
          <input type="text" id="rev-city" placeholder="शहर (उदा. पुणे)*" class="border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white" />
        </div>
        <select id="rev-stars" class="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white">
          <option value="5 ★">⭐⭐⭐⭐⭐ (5 - खूप छान)</option>
          <option value="4 ★">⭐⭐⭐⭐ (4 - छान)</option>
          <option value="3 ★">⭐⭐⭐ (3 - ठीक)</option>
          <option value="2 ★">⭐⭐ (2 - सुधारणा हवी)</option>
          <option value="1 ★">⭐ (1 - असमाधानी)</option>
        </select>
        <textarea id="rev-comment" rows="2" placeholder="प्रॉडक्टबद्दल तुमचा अनुभव लिहा*" class="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white"></textarea>
        <button onclick="submitReview(${p.id})" class="w-full bg-[#9F2089] text-white font-semibold py-2 rounded-lg text-xs">
          Submit Review on Website
        </button>
      </div>
    </div>
  `;

  const modal = document.getElementById("product-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function submitReview(productId) {
  const product = getSafeProducts().find(p => p.id === productId);
  if (!product) return;

  const name = document.getElementById("rev-name").value.trim();
  const city = document.getElementById("rev-city").value.trim();
  const stars = document.getElementById("rev-stars").value;
  const comment = document.getElementById("rev-comment").value.trim();

  if (!name || !city || !comment) {
    alert("कृपया तुमचे नाव, शहर आणि रिव्ह्यू लिहा.");
    return;
  }

  const savedMap = getSavedReviewsMap();
  if (!Array.isArray(savedMap[productId])) {
    savedMap[productId] = [];
  }
  savedMap[productId].push({ name, city, stars, comment });
  saveReviewsMap(savedMap);

  renderProducts();
  openModal(productId);
  alert("तुमचा रिव्ह्यू वेबसाइटवर यशस्वीरित्या सबमिट झाला आहे!");
}

function closeModal() {
  const modal = document.getElementById("product-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function addToCart(id, openCartImmediately) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = getSafeProducts().find(p => p.id === id);
    if (!product) return;
    cart.push({ ...product, qty: 1 });
  }
  closeModal();
  renderCart();
  if (openCartImmediately) toggleCart(true);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  renderCart();
}

function toggleCart(show) {
  const drawer = document.getElementById("cart-drawer");
  if (show) {
    drawer.classList.remove("hidden");
    drawer.classList.add("flex");
    renderCart();
  } else {
    drawer.classList.add("hidden");
    drawer.classList.remove("flex");
  }
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalQty;

  const list = document.getElementById("cart-items-list");
  const checkoutSec = document.getElementById("checkout-section");
  const footer = document.getElementById("cart-footer");

  if (cart.length === 0) {
    list.innerHTML = `<p class="text-center text-gray-500 text-sm py-10">Your cart is empty. Add DIY kits or Rangoli sets!</p>`;
    checkoutSec.classList.add("hidden");
    footer.classList.add("hidden");
    return;
  }

  checkoutSec.classList.remove("hidden");
  footer.classList.remove("hidden");

  list.innerHTML = cart.map(item => {
    const imgs = getProductImages(item);
    const thumb = imgs[0] || "";
    return `
      <div class="flex items-center justify-between gap-2 border border-gray-200 rounded-lg p-2">
        <img src="${thumb}" class="w-14 h-14 rounded object-contain bg-gray-50" />
        <div class="flex-1 min-w-0">
          <p class="text-xs font-semibold text-gray-800 truncate">${item.title}</p>
          <p class="text-sm font-bold text-gray-900 mt-0.5">₹${item.price * item.qty}</p>
        </div>
        <div class="flex items-center border border-gray-300 rounded">
          <button onclick="changeQty(${item.id}, -1)" class="px-2 py-0.5 text-sm font-bold text-[#9F2089]">-</button>
          <span class="px-2 text-xs font-bold">${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)" class="px-2 py-0.5 text-sm font-bold text-[#9F2089]">+</button>
        </div>
      </div>
    `;
  }).join("");

  updateCartTotals();
}

function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const pinEl = document.getElementById("checkout-pincode");
  const pin = pinEl ? pinEl.value.replace(/\D/g, "").slice(0, 6) : "";
  if (pinEl && pinEl.value !== pin) pinEl.value = pin;

  const zone = resolveShippingByPincode(pin);
  const checkedPay = document.querySelector('input[name="paymode"]:checked');
  const payMode = checkedPay ? checkedPay.value : "Online / UPI";
  const codFee = payMode === "Cash on Delivery" ? 35 : 0;

  document.getElementById("bill-subtotal").textContent = `₹${subtotal}`;

  const zoneInfo = document.getElementById("zone-info");
  const billShipping = document.getElementById("bill-shipping");
  const codRow = document.getElementById("cod-row");

  if (codFee > 0) {
    codRow.classList.remove("hidden");
    codRow.classList.add("flex");
  } else {
    codRow.classList.add("hidden");
    codRow.classList.remove("flex");
  }

  if (zone) {
    zoneInfo.textContent = `✓ ${zone.label}`;
    zoneInfo.className = "text-xs mt-1.5 font-semibold text-green-700";
    billShipping.textContent = `₹${zone.charge}`;
    document.getElementById("bill-total").textContent = `₹${subtotal + zone.charge + codFee}`;
  } else {
    zoneInfo.textContent = "Enter valid 6-digit pincode to calculate delivery charge.";
    zoneInfo.className = "text-xs mt-1.5 font-medium text-gray-600";
    billShipping.textContent = "Enter Pincode";
    document.getElementById("bill-total").textContent = `₹${subtotal + codFee} + Delivery`;
  }
}

// पिनकोड टाकल्यावर किंवा बदलल्यावर लगेच टोटल अपडेट करण्यासाठी listener
document.addEventListener("input", (e) => {
  if (e.target && e.target.id === "checkout-pincode") {
    updateCartTotals();
  }
});

document.addEventListener("change", (e) => {
  if (e.target && (e.target.id === "checkout-pincode" || e.target.name === "paymode")) {
    updateCartTotals();
  }
});

async function placeWhatsAppOrder() {
  const pinEl = document.getElementById("checkout-pincode");
  const pin = pinEl ? pinEl.value.replace(/\D/g, "").slice(0, 6) : "";
  const zone = resolveShippingByPincode(pin);
  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const checkedPay = document.querySelector('input[name="paymode"]:checked');
  const payMode = checkedPay ? checkedPay.value : "Online / UPI";

  if (!zone) {
    alert("कृपया डिलिव्हरी चार्ज तपासण्यासाठी ६-अंकी पिनकोड टाका.");
    return;
  }
  if (!name || !phone || !address) {
    alert("कृपया तुमचे नाव, मोबाईल नंबर आणि पूर्ण पत्ता भरा.");
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const codFee = payMode === "Cash on Delivery" ? 35 : 0;
  const grandTotal = subtotal + zone.charge + codFee;

  if (typeof window.saveOrderToDashboard === "function") {
    try {
      await window.saveOrderToDashboard({
        customerName: name,
        phone,
        pincode: pin,
        address,
        paymentMode: payMode,
        deliveryCharge: Number(zone.charge) || 0,
        codFee,
        totalAmount: grandTotal,
        items: cart.map(i => ({ name: i.title, qty: i.qty, price: i.price }))
      });
    } catch (err) {
      console.error("Dashboard save skipped/failed:", err);
    }
  }

  const itemsText = cart.map((i, idx) => `${idx + 1}. ${i.title} (x${i.qty}) - ₹${i.price * i.qty}`).join("\n");

  const message = `🛍️ *NEW ORDER - colourcast_26*\n\n` +
    `*Items:*\n${itemsText}\n\n` +
    `*Item Total:* ₹${subtotal}\n` +
    `*Delivery (${pin}):* ₹${zone.charge}\n` +
    (codFee ? `*COD Fee:* ₹${codFee}\n` : "") +
    `*Grand Total:* ₹${grandTotal}\n` +
    `*Payment Mode:* ${payMode}\n\n` +
    `*Customer Details:*\nName: ${name}\nPhone: ${phone}\nAddress: ${address} - ${pin}`;

  const whatsappNum = typeof SELLER_WHATSAPP !== "undefined" ? SELLER_WHATSAPP : "919322466302";
  const url = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

renderProducts();