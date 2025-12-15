/* ===============================
   DATA PRODUK (GLOBAL)
================================*/
const products = [
    { id:1, name:"Keripik Pedas", category:"keripik", price:15000, img:"img/keripik.jpg", desc:"Keripik pedas renyah dengan bumbu premium khas DIGISNACK." },
    { id:2, name:"Basreng Daun Jeruk", category:"basreng", price:18000, img:"img/basreng.jpg", desc:"Basreng pedas gurih dengan aroma daun jeruk!" },
    { id:3, name:"Makaroni Pedas", category:"makaroni", price:12000, img:"img/makaroni.jpg", desc:"Makaroni kriuk pedas nikmat!" }
];

/* ===============================
   LOCAL STORAGE CART SYSTEM
================================*/
function loadCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    let cart = loadCart();
    let count = cart.reduce((sum, item) => sum + item.qty, 0);

    const badge = document.getElementById("cartCount");
    if (badge) badge.innerText = count;
}

updateCartCount();

/* ===============================
   POPUP NOTIFIKASI
================================*/
function showPopup(msg) {
    const popup = document.getElementById("popup");
    if (!popup) return;

    popup.innerText = msg;
    popup.style.opacity = 1;
    popup.style.transform = "translateY(0)";

    setTimeout(() => {
        popup.style.opacity = 0;
        popup.style.transform = "translateY(20px)";
    }, 1500);
}

/* ===============================
   ADD TO CART (GLOBAL)
================================*/
function addToCart(id, ev) {
    let cart = loadCart();
    let p = products.find(x => x.id === id);

    if (!p) return;

    let idx = cart.findIndex(i => i.id === id);

    if (idx !== -1) {
        cart[idx].qty++;
    } else {
        cart.push({
            id: p.id,
            name: p.name,
            price: p.price,
            img: p.img,
            qty: 1
        });
    }

    saveCart(cart);
    updateCartCount();

    // animasi tombol
    if (ev && ev.target) {
        let btn = ev.target;
        btn.style.transform = "scale(0.85)";
        setTimeout(() => btn.style.transform = "scale(1)", 120);
    }

    showPopup(`${p.name} ditambahkan ke keranjang!`);
}

/* ===============================
   PRODUK LIST (HANYA UNTUK produk.html)
================================*/
function loadProducts(list) {
    const productList = document.getElementById("productList");
    if (!productList) return;

    productList.innerHTML = "";

    list.forEach(p => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p>${p.category}</p>
                <p class="price">Rp ${p.price.toLocaleString("id-ID")}</p>

                <div class="btn-area">
                    <button class="detail-btn" onclick="openDetail(${p.id})">Detail</button>
                    <button class="add-btn" onclick="addToCart(${p.id}, event)">Tambah</button>
                </div>
            </div>
        `;
    });
}

/* ===============================
   SEARCH PRODUK
================================*/
const searchInput = document.getElementById("searchInput");
if (searchInput) {
    searchInput.addEventListener("input", function () {
        let key = this.value.toLowerCase();
        let filtered = products.filter(p =>
            p.name.toLowerCase().includes(key) ||
            p.category.toLowerCase().includes(key)
        );
        loadProducts(filtered);
    });
}

/* ===============================
   FILTER KATEGORI
================================*/
function filterCategory(cat) {
    if (cat === "all") loadProducts(products);
    else loadProducts(products.filter(p => p.category === cat));
}

/* ===============================
   MODAL DETAIL
================================*/
function openDetail(id) {
    const modal = document.getElementById("detailModal");
    if (!modal) return;

    const p = products.find(x => x.id === id);

    document.getElementById("modalImg").src = p.img;
    document.getElementById("modalName").innerText = p.name;
    document.getElementById("modalDesc").innerText = p.desc;
    document.getElementById("modalPrice").innerText =
        "Rp " + p.price.toLocaleString("id-ID");

    modal.style.display = "flex";
}

function closeModal() {
    const modal = document.getElementById("detailModal");
    if (modal) modal.style.display = "none";
}

/* ===============================
   CART PAGE FUNCTION (cart.html)
================================*/
function renderCart() {
    const box = document.getElementById("cartList");
    if (!box) return;

    let cart = loadCart();
    box.innerHTML = "";

    if (cart.length === 0) {
        box.innerHTML = "<p style='text-align:center;font-size:18px;'>Keranjang kosong 😢</p>";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        box.innerHTML += `
            <div class="cart-item">
                <div class="left">
                    <img src="${item.img}">
                    <div class="info">
                        <h4>${item.name}</h4>
                        <p>Rp ${item.price.toLocaleString("id-ID")}</p>
                        <button class="btn-remove" onclick="removeItem(${index})">Hapus</button>
                    </div>
                </div>

                <div class="qty">
                    <button onclick="minusQty(${index})">−</button>
                    <span>${item.qty}</span>
                    <button onclick="addQty(${index})">+</button>
                </div>
            </div>
        `;
    });

    box.innerHTML += `
        <div class="total-box">
            Total: Rp ${total.toLocaleString("id-ID")}
        </div>

        <button class="btn-checkout" onclick="checkout()">Checkout</button>
    `;
}

function addQty(i) {
    let cart = loadCart();
    cart[i].qty++;
    saveCart(cart);
    renderCart();
}

function minusQty(i) {
    let cart = loadCart();
    if (cart[i].qty > 1) cart[i].qty--;
    else cart.splice(i, 1);
    saveCart(cart);
    renderCart();
}

function removeItem(i) {
    let cart = loadCart();
    cart.splice(i, 1);
    saveCart(cart);
    renderCart();
}

/* ===============================
   CHECKOUT PAGE FUNCTION
================================*/
function renderOrder() {
    const list = document.getElementById("orderList");
    if (!list) return;

    let cart = loadCart();
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        list.innerHTML += `
            <div class="item">
                <p>${item.name} (x${item.qty})</p>
                <p>Rp ${item.price.toLocaleString("id-ID")}</p>
            </div>
        `;
    });

    document.getElementById("totalHarga").innerText =
        "Total: Rp " + total.toLocaleString("id-ID");
}

function checkout() {
    location.href = "checkout.html";
}

function kirimWA() {
    let cart = loadCart();
    let nama = document.getElementById("nama").value;
    let wa = document.getElementById("wa").value;
    let alamat = document.getElementById("alamat").value;

    if (!nama || !wa || !alamat) {
        alert("Semua data harus diisi!");
        return;
    }

    let pesan = "*PESANAN DIGISNACK*\n\n";
    cart.forEach(item => {
        pesan += `• ${item.name} x${item.qty} = Rp ${item.price.toLocaleString("id-ID")}\n`;
    });

    pesan += `\nTotal: *Rp ${cart.reduce((t,i)=>t+i.price*i.qty,0).toLocaleString("id-ID")}*\n\n`;
    pesan += `*Data Pembeli:*\nNama: ${nama}\nWA: ${wa}\nAlamat:\n${alamat}`;

    let url = "https://wa.me/6281234567890?text=" + encodeURIComponent(pesan);
    window.open(url, "_blank");
}

/* ===============================
   AUTO INIT PAGE
================================*/
window.onload = function () {
    if (document.getElementById("productList")) loadProducts(products);
    if (document.getElementById("cartList")) renderCart();
    if (document.getElementById("orderList")) renderOrder();
};
