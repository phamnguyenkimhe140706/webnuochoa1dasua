// 1. Hàm hiện mã QR (PHẢI ĐỂ Ở NGOÀI CÙNG như vầy nè)
function toggleQR(show) {
    const qrContainer = document.getElementById('qr-container');
    if (qrContainer) {
        qrContainer.style.display = show ? 'block' : 'none';
    }
}

// 2. Các hàm xử lý giỏ hàng và đặt hàng
document.addEventListener('DOMContentLoaded', () => {
    renderCheckout();
    
    // Tự động điền họ tên nếu Thượng khách đã đăng nhập tài khoản từ trước
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const nameInput = document.getElementById('checkout-name');
        if (nameInput) {
            nameInput.value = currentUser.name || '';
        }
    }
    
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleOrder);
    }
});

// Hàm hiển thị danh sách sản phẩm
function renderCheckout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('checkout-items');
    const subtotalEl = document.getElementById('subtotal');
    const finalEl = document.getElementById('final-total');

    if (!container) return; // Bảo vệ code không bị lỗi nếu không tìm thấy ID

    if (cart.length === 0) {
        alert("Giỏ hàng của bạn đang trống!");
        window.location.href = "sanpham.html"; 
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        let priceNum = typeof item.price === 'string' ? parseInt(item.price.replace(/\D/g, '')) : item.price;
        let lineTotal = priceNum * item.quantity;
        total += lineTotal;

        return `
            <div class="checkout-item-line" style="display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 13px; color: #ccc;">
                <span>${item.name} <small>(x${item.quantity})</small></span>
                <span>${lineTotal.toLocaleString('vi-VN')} ₫</span>
            </div>
        `;
    }).join('');

    subtotalEl.innerText = total.toLocaleString('vi-VN') + " ₫";
    finalEl.innerText = total.toLocaleString('vi-VN') + " ₫";
}

// Hàm hiển thị Modal thông báo Thanh toán thành công cực kỳ nghệ thuật và luxury
function showPaymentSuccessModal(paymentMethod, name, phone, address) {
    // Tạo ngẫu nhiên một mã đơn hàng sang xịn mịn
    const orderId = 'DHV-' + Math.floor(100000 + Math.random() * 900000);
    const currentDate = new Date().toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });

    const methodText = paymentMethod === 'qr' ? 'Chuyển khoản Ngân hàng (QR Code)' : 'Thanh toán khi nhận hàng (COD)';
    const statusInfo = paymentMethod === 'qr' 
        ? 'Hệ thống đang xác thực tự động giao dịch chuyển khoản của quý khách. Đơn hàng sẽ sớm được bàn giao cho đơn vị vận chuyển.' 
        : 'Nhân viên CSKH của DHV Perfume sẽ gọi điện xác nhận và tiến hành đóng gói giao hỏa tốc đến quý khách.';

    // LẤY GIỎ HÀNG VÀ TÍNH TỔNG TIỀN ĐỂ LƯU VÀO ĐƠN HÀNG
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let totalAmount = 0;
    cart.forEach(item => {
        let priceNum = typeof item.price === 'string' ? parseInt(item.price.replace(/\D/g, '')) : item.price;
        totalAmount += priceNum * item.quantity;
    });

    // LƯU ĐƠN HÀNG VÀO LOCALSTORAGE
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push({
        orderId: orderId,
        date: currentDate,
        customerName: name,
        customerPhone: phone,
        customerAddress: address,
        items: cart,
        total: totalAmount,
        paymentMethod: methodText,
        status: 'Đang xử lý'
    });
    localStorage.setItem('orders', JSON.stringify(orders));

    // Tạo overlay modal
    const modal = document.createElement('div');
    modal.id = 'payment-success-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(15px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999999;
        opacity: 0;
        transition: opacity 0.5s ease;
    `;

    // Cấu trúc thẻ Success Card mạ vàng gold hoàng gia
    modal.innerHTML = `
        <div class="checkout-success-card" style="
            background: rgba(10, 10, 10, 0.95);
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 8px;
            padding: 50px 40px;
            text-align: center;
            max-width: 530px;
            width: 90%;
            box-shadow: 0 30px 70px rgba(0, 0, 0, 0.8), inset 0 0 30px rgba(212, 175, 55, 0.03);
            position: relative;
            overflow: hidden;
            transform: translateY(30px);
            transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
            color: #fff;
        ">
            <!-- Hiệu ứng tia sáng quét vàng gold -->
            <div class="shine-effect" style="
                position: absolute;
                top: 0; left: -150%;
                width: 50%; height: 100%;
                background: linear-gradient(to right, transparent, rgba(212, 175, 55, 0.15), transparent);
                transform: skewX(-25deg);
                animation: successShine 4s infinite ease-in-out;
            "></div>

            <style>
                @keyframes successShine {
                    0% { left: -150%; }
                    50% { left: 150%; }
                    100% { left: 150%; }
                }
                @keyframes drawSuccessCircle {
                    to { stroke-dashoffset: 0; }
                }
                @keyframes drawSuccessCheck {
                    to { stroke-dashoffset: 0; }
                }
            </style>

            <!-- Cụm SVG Checkmark vẽ tay động -->
            <div style="margin: 0 auto 25px; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center;">
                <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="45" stroke="#d4af37" stroke-width="2.5" stroke-linecap="round" style="stroke-dasharray: 283; stroke-dashoffset: 283; animation: drawSuccessCircle 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;" />
                    <path d="M32 52 L45 65 L68 37" stroke="#d4af37" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray: 100; stroke-dashoffset: 100; animation: drawSuccessCheck 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.8s forwards;" />
                </svg>
            </div>

            <!-- Tiêu đề & Lời cảm ơn -->
            <h3 style="font-family: 'Montserrat', sans-serif !important; font-size: 14px; font-weight: 500; letter-spacing: 5px; color: #fff; margin-bottom: 12px; text-transform: uppercase;">THANH TOÁN THÀNH CÔNG</h3>
            <p style="font-family: 'Montserrat', sans-serif !important; font-size: 11px; color: #888; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 25px;">Cảm ơn quý khách đã tin dùng sản phẩm của DHV</p>
            
            <!-- Bảng thông tin biên nhận sang chảnh -->
            <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 20px 25px; border-radius: 4px; text-align: left; margin-bottom: 30px; font-family: 'Montserrat', sans-serif !important;">
                <p style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 12px; color: #888; line-height: 1.5;"><span style="letter-spacing: 1px;">MÃ ĐƠN HÀNG:</span> <strong style="color: #d4af37; font-weight: 500;">${orderId}</strong></p>
                <p style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 12px; color: #888; line-height: 1.5;"><span style="letter-spacing: 1px;">PHƯƠNG THỨC:</span> <strong style="color: #fff; font-weight: 400;">${paymentMethod === 'qr' ? 'Chuyển khoản QR' : 'COD (Khi nhận hàng)'}</strong></p>
                <p style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 12px; color: #888; line-height: 1.5;"><span style="letter-spacing: 1px;">THỜI GIAN:</span> <strong style="color: #fff; font-weight: 400;">${currentDate}</strong></p>
                <p style="display: flex; justify-content: space-between; font-size: 12px; color: #888; line-height: 1.5;"><span style="letter-spacing: 1px;">VẬN CHUYỂN:</span> <strong style="color: #fff; font-weight: 400;">Miễn phí (FREE)</strong></p>
            </div>

            <!-- Dòng nhắn nhủ thơ mộng -->
            <p style="font-family: 'Cormorant Garamond', serif !important; font-size: 15px; font-style: italic; color: #ccc; line-height: 1.6; margin-bottom: 35px; max-width: 440px; margin-left: auto; margin-right: auto; letter-spacing: 0.5px;">
                "${statusInfo}"
            </p>

            <!-- Nút bấm quay lại -->
            <button id="btn-success-close" style="
                padding: 16px 45px;
                background: transparent;
                border: 1px solid #d4af37;
                color: #d4af37;
                font-family: 'Montserrat', sans-serif !important;
                font-size: 11px;
                letter-spacing: 3px;
                text-transform: uppercase;
                cursor: pointer;
                transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
                box-shadow: 0 4px 15px rgba(212, 175, 55, 0.05);
            ">TIẾP TỤC KHÁM PHÁ</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Kích hoạt hiệu ứng chuyển động mượt
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('.checkout-success-card').style.transform = 'translateY(0)';
    }, 50);

    // Trình xử lý hành vi cho nút bấm
    const closeBtn = modal.querySelector('#btn-success-close');
    
    closeBtn.onmouseenter = () => {
        closeBtn.style.borderColor = '#fff';
        closeBtn.style.background = '#d4af37';
        closeBtn.style.color = '#000';
        closeBtn.style.boxShadow = '0 0 25px rgba(212, 175, 55, 0.4)';
        closeBtn.style.letterSpacing = '5px';
    };
    closeBtn.onmouseleave = () => {
        closeBtn.style.borderColor = '#d4af37';
        closeBtn.style.background = 'transparent';
        closeBtn.style.color = '#d4af37';
        closeBtn.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.05)';
        closeBtn.style.letterSpacing = '3px';
    };

    closeBtn.onclick = () => {
        modal.style.opacity = '0';
        modal.querySelector('.checkout-success-card').style.transform = 'translateY(30px)';
        setTimeout(() => {
            modal.remove();
            localStorage.removeItem('cart'); // Xóa sạch giỏ hàng
            window.location.href = "../html/trangchu.html"; // Chuyển về trang chủ
        }, 500);
    };
}

// Trình hiển thị Toast thông báo Luxury cho trang thanh toán
function showCheckoutToast(message, isSuccess = true) {
    const existing = document.getElementById('checkoutToast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'checkoutToast';
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: rgba(0, 0, 0, 0.95);
        color: #fff;
        border: 1px solid ${isSuccess ? '#d4af37' : '#ff4d4d'};
        padding: 15px 25px;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 12px;
        letter-spacing: 1px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        z-index: 100000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        display: flex;
        align-items: center;
        gap: 12px;
    `;

    const icon = isSuccess ? 
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>` : 
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4d4d" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

    toast.innerHTML = `${icon} <span style="line-height: 1.4;">${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 50);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// Hàm xử lý khi nhấn "XÁC NHẬN ĐẶT HÀNG"
function handleOrder(event) {
    event.preventDefault(); // CHẶN LỖI văng trang như image_63a842.png

    const nameInput = document.getElementById('checkout-name');
    const phoneInput = document.getElementById('checkout-phone');
    const addressInput = document.getElementById('checkout-address');

    if (!nameInput || !phoneInput || !addressInput) return;

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();

    // 1. Ràng buộc Họ và tên: Hỗ trợ 100% tiếng Việt Unicode có dấu, từ 2-50 ký tự
    const nameRegex = /^[\p{L}\s']{2,50}$/u;
    if (!nameRegex.test(name)) {
        showCheckoutToast('Họ và tên không hợp lệ. Vui lòng nhập từ 2-50 chữ cái (không bao gồm số hay ký tự đặc biệt).', false);
        nameInput.focus();
        return;
    }

    // 2. Ràng buộc Số điện thoại: Phải bắt đầu bằng số 0, đúng 10 số (theo định dạng sđt Việt Nam)
    const phoneRegex = /^(03|05|07|08|09)\d{8}$/;
    if (!phoneRegex.test(phone)) {
        showCheckoutToast('Số điện thoại không hợp lệ. Vui lòng nhập đúng 10 số di động (bắt đầu bằng 03, 05, 07, 08, 09).', false);
        phoneInput.focus();
        return;
    }

    // 3. Ràng buộc Địa chỉ: Tối thiểu 6 ký tự để tránh nhập địa chỉ giả/thiếu thông tin
    if (address.length < 6) {
        showCheckoutToast('Địa chỉ nhận hàng quá ngắn. Quý khách vui lòng cung cấp địa chỉ chi tiết hơn.', false);
        addressInput.focus();
        return;
    }

    const paymentMethod = document.querySelector('input[name="pay"]:checked').value;
    const btn = document.querySelector('.btn-order');
    
    btn.innerText = "ĐANG XỬ LÝ...";
    btn.disabled = true;

    setTimeout(() => {
        btn.innerText = "XÁC NHẬN ĐẶT HÀNG";
        btn.disabled = false;
        
        // Gọi hiển thị Modal thông báo thanh toán luxury và lưu đơn hàng
        showPaymentSuccessModal(paymentMethod, name, phone, address);
    }, 1500);
}