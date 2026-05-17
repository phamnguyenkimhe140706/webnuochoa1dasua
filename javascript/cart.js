function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const total = cart.reduce((acc, item) => acc + item.quantity, 0);
    
    // Tìm kiếm tất cả các lớp badge giỏ hàng trên Header để đồng bộ tuyệt đối
    const badges = document.querySelectorAll(".cart-badge, .cart-count, #cart-count");
    badges.forEach((badge) => {
        if (badge) {
            badge.innerText = total;
            badge.style.display = total > 0 ? 'flex' : 'none';
        }
    });
}


// --- PHẦN 2: HÀM HIỂN THỊ GIỎ HÀNG (QUAN TRỌNG - THIẾU CÁI NÀY LÀ TRẮNG TRANG) ---
function renderCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const display = document.getElementById('cart-display');
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');

    // Nếu không có sản phẩm
    if (!display) return; // Nếu ko phải trang giỏ hàng thì thoát hàm

    if (cart.length === 0) {
        display.innerHTML = `
            <div style="text-align:center; padding: 50px; color: #888;">
                <p>Bộ sưu tập của bạn đang trống.</p>
                <a href="sanpham.html" style="color: #D4AF37; text-decoration: underline;">Khám phá ngay</a>
            </div>`;
        if (subtotalEl) subtotalEl.innerText = "0 ₫";
        if (totalEl) totalEl.innerText = "0 ₫";
        return;
    }

    let totalAmount = 0;
    let html = cart.map((item, index) => {
        let priceNum = typeof item.price === 'string' ? parseInt(item.price.replace(/\D/g, '')) : item.price;
        let lineTotal = priceNum * item.quantity;
        totalAmount += lineTotal;

        return `
            <div class="item-row">
                <div class="item-info">
                    <img src="${item.image || item.img}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name.toUpperCase()}</h4>
                        <button class="btn-del" onclick="removeItem(${index})">Gỡ bỏ</button>
                    </div>
                </div>
                <div class="qty-box">
                    <button onclick="updateQty(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQty(${index}, 1)">+</button>
                </div>
                <div class="item-subtotal">
                    ${lineTotal.toLocaleString('vi-VN')} ₫
                </div>
            </div>`;
    }).join('');

    display.innerHTML = html;
    if (subtotalEl) subtotalEl.innerText = totalAmount.toLocaleString('vi-VN') + " ₫";
    if (totalEl) totalEl.innerText = totalAmount.toLocaleString('vi-VN') + " ₫";
}

// --- PHẦN 3: CẬP NHẬT SỐ LƯỢNG TRONG GIỎ ---
function updateQty(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart[index].quantity += change;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

// --- PHẦN 4: XÓA SẢN PHẨM ---
function removeItem(index) {
    if(confirm("Bạn muốn bỏ sản phẩm này khỏi danh sách?")) {
        let cart = JSON.parse(localStorage.getItem('cart'));
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }
}

// --- PHẦN 5: CHUYỂN TRANG THANH TOÁN ---
function goToCheckout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert("Giỏ hàng trống không à!");
    } else {
        window.location.href = "thanhtoan.html";
    }
}

// --- PHẦN 6: LẮNG NGHE SỰ KIỆN THÊM VÀO GIỎ ---
// Hàm hiển thị Toast thông báo thêm giỏ hàng siêu đẹp mắt, chuẩn luxury
function showAddToCartToast(productData) {
    const existing = document.getElementById('cart-success-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'cart-success-toast';
    toast.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        background: rgba(10, 10, 10, 0.96);
        border: 1px solid rgba(212, 175, 55, 0.4);
        padding: 15px 20px;
        border-radius: 4px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.6);
        z-index: 999999;
        display: flex;
        align-items: center;
        gap: 15px;
        max-width: 380px;
        width: calc(100% - 60px);
        opacity: 0;
        transform: translateX(50px);
        transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
        font-family: 'Montserrat', sans-serif !important;
        color: #fff;
    `;

    // Cấu trúc nội dung Toast có hình ảnh thu nhỏ, tên sản phẩm và nút xem giỏ hàng
    toast.innerHTML = `
        <img src="${productData.image || productData.img || '../images/sp1.jpg'}" alt="${productData.name}" style="
            width: 50px;
            height: 50px;
            object-fit: cover;
            border: 1px solid rgba(212, 175, 55, 0.2);
            border-radius: 2px;
        ">
        <div style="flex: 1; display: flex; flex-direction: column; gap: 4px;">
            <span style="font-size: 10px; color: #d4af37; letter-spacing: 2px; text-transform: uppercase; font-weight: 500;">ĐÃ THÊM VÀO GIỎ HÀNG</span>
            <span style="font-size: 12px; font-weight: 400; color: #fff; letter-spacing: 0.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px;">${productData.name.toUpperCase()}</span>
        </div>
        <a href="cart.html" style="
            font-size: 10px;
            color: #fff;
            text-decoration: none;
            border: 1px solid #d4af37;
            padding: 8px 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
            white-space: nowrap;
            transition: all 0.3s ease;
            font-weight: 400;
        " onmouseover="this.style.background='#d4af37'; this.style.color='#000';" onmouseout="this.style.background='transparent'; this.style.color='#fff';">XEM GIỎ</a>
    `;

    document.body.appendChild(toast);

    // Trượt & Hiện hình
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 50);

    // Tự động biến mất sau 4 giây
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(50px)';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

function addItemToCart(productData) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const index = cart.findIndex(item => item.name === productData.name);
    if (index >= 0) {
        cart[index].quantity += 1;
    } else {
        cart.push(productData);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Gọi hiển thị Toast thành công siêu đẹp mắt
    showAddToCartToast(productData);
}

document.addEventListener('click', function(e) {
    if (e.target && e.target.classList.contains('btn-add')) {
        const name = e.target.getAttribute('data-name');
        const price = e.target.getAttribute('data-price');
        const img = e.target.getAttribute('data-img');
        if (name && price) {
            addItemToCart({ name, price, image: img, quantity: 1 });
        }
    }
});

// --- PHẦN 7: ĐỒNG BỘ GIỮA CÁC TRANG VÀ TAB ---

// 1. Chạy ngay khi vừa load trang (Bất kể trang nào có nhúng file này)
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount(); // Luôn cập nhật số lượng ở header
    renderCart();      // Chỉ chạy nếu có id="cart-display" (đã có if !display ở trên)
});

// 2. Lắng nghe thay đổi từ các tab hoặc trang khác (Sửa lỗi ngoặc ở đây)
window.addEventListener('storage', (e) => {
    if (e.key === 'cart') {
        updateCartCount(); // Cập nhật lại số header khi tab khác thêm đồ
        if (typeof renderCart === "function") {
            renderCart();  // Vẽ lại bảng nếu đang ở trang giỏ hàng
        }
    }
});
