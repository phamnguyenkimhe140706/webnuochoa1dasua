document.addEventListener('DOMContentLoaded', function() {
    const s = 'style="text-decoration:none!important; color:#bbb!important; display:block; margin-bottom:12px; font-size:13px; transition:0.3s;"';
    const h4S = 'style="font-size:13px; letter-spacing:3px; margin-bottom:25px; color:#ffffff; text-transform:uppercase; font-family:sans-serif; font-weight:600;"';
    
    const footerHTML = `
    <footer style="background-color:#000000; padding:80px 0 40px; border-top:1px solid #222; margin-top:80px; font-family:sans-serif; clear:both;">
        <div class="footer-container" style="max-width:1200px; margin:0 auto; padding:0 30px; display:grid; grid-template-columns: 1.5fr 1fr 1fr 1.5fr; gap:50px;">
            
            <!-- CỘT 1: THÔNG TIN & SOCIAL -->
            <div class="footer-col">
                <h3 style="font-family:serif; color:#d4af37!important; font-size:28px; letter-spacing:5px; text-transform:uppercase; margin-bottom:25px; font-weight:400;">DHV PERFUM</h3>
                <div style="font-size:13px; color:#ccc; line-height:1.8;">
                    <!-- Địa chỉ với icon đã fix màu -->
                   <!-- Địa chỉ có gắn link Google Maps -->
<a href="https://maps.app.goo.gl/MNLkpjH7t4jtFziQ7" 
   target="_blank" 
   style="display:flex; align-items:center; gap:10px; margin-bottom:10px; text-decoration:none; color:#ccc;">
    
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
    
    <span>12 Nguyễn Văn Bảo, Gò Vấp, HCM</span>
</a>
                    <!-- SĐT với icon đã fix màu -->
                    <p style="display:flex; align-items:center; gap:10px; margin-bottom:20px;">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.28-2.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        0363247914
                    </p>
                    
                    <p style="color:#fff; font-size:11px; letter-spacing:1px; text-transform:uppercase; margin-bottom:15px; font-weight:600;">Kết nối với chúng tôi</p>
                    <div style="display:flex; gap:20px; align-items: center;">
                    <!-- Facebook -->
                    <a href="https://www.facebook.com/share/17VEyMgoGU/" style="color:#ffffff;"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
    
                    <!-- Instagram -->
                    <a href="https://www.instagram.com/dhvperfume/" style="color:#ffffff;"><svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
    
                    <!-- TikTok -->
                    <a href="https://www.tiktok.com/@d.hv_206" style="color:#ffffff;">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 448 512">
                    <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/>
                    </svg>
                    </a>
                    </div>
                </div>
            </div>

            <!-- CỘT 2: SẢN PHẨM -->
            <div class="footer-col">
                <h4 ${h4S}>Sản Phẩm</h4>
                <a href="sanpham.html" ${s}>Nước hoa Nam</a>
                <a href="sanpham.html" ${s}>Nước hoa Nữ</a>
                <a href="bosuutap.html" ${s}>Bộ sưu tập</a>
            </div>

            <!-- CỘT 3: HỖ TRỢ -->
            <div class="footer-col">
                <h4 ${h4S}>Hỗ Trợ</h4>
                <a href="chinhsach.html" ${s}>Chính sách đổi trả</a>
                <a href="baomat.html" ${s}>Bảo mật thông tin</a>
                <a href="huongdan.html" ${s}>Bản đồ khứu giác</a>
                <a href="lienhe.html" ${s}>Liên hệ hỗ trợ</a>
                <a href="sitemap.html" ${s}>Site Map</a>
            </div>

            <!-- CỘT 4: NEWSLETTER & THANH TOÁN -->
            <div class="footer-col">
                <h4 ${h4S}>Bản Tin </h4>
                <p style="font-size:12px; color:#888; margin-bottom:20px; font-style:italic;">Đăng ký để nhận tin độc quyền.</p>
                <div style="border-bottom:1px solid #d4af37; display:flex; padding-bottom:8px; margin-bottom:30px;">
                    <input type="email" id="footerEmail" placeholder="EMAIL CỦA BẠN..." style="border:none; background:none; outline:none; flex:1; font-size:11px; letter-spacing:1px; color:#fff;">
                    <button type="button" id="btnFooterSubscribe" style="border:none; background:none; color:#d4af37; cursor:pointer; font-weight:bold; font-size:12px;">GỬI</button>
                </div>
                
                <p style="color:#fff; font-size:11px; letter-spacing:1px; text-transform:uppercase; margin-bottom:15px; font-weight:600;">Thanh toán an toàn</p>
                <div style="display:flex; gap:12px; align-items:center;">
                    <!-- Logo Momo -->
                    <img src="https://cdn.haitrieu.com/wp-content/uploads/2022/10/Logo-MoMo-Square.png" alt="Momo" style="height:22px;">
                    <!-- Logo Apple Pay -->
                    <img src="https://thietkelogo.mondial.vn/wp-content/uploads/2024/02/apple_pay-logo-brandlogos.net_.png" alt="Apple Pay" style="height:22px; filter: brightness(0) invert(1);">
                    <!-- Logo Card -->
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7GfpSulVL8a-OHDJwfdE1MOrVGDP71J7oQA&s" alt="Visa" style="height:20px;">
                </div>
            </div>
        </div>
        
        <div style="text-align:center; margin-top:60px; padding-top:20px; border-top:1px solid #222; font-size:10px; color:#666; letter-spacing:3px;">
            © 2026 DHV PERFUM. ALL RIGHTS RESERVED.
        </div>
    </footer>`;

    document.body.insertAdjacentHTML('beforeend', footerHTML);

    // --- HIỂN THỊ TOAST NOTIFICATION LUXURY ---
    function showToast(message, isSuccess = true) {
        const existing = document.getElementById('footerToast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.id = 'footerToast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: rgba(0, 0, 0, 0.95);
            color: #fff;
            border: 1px solid ${isSuccess ? '#d4af37' : '#ff4d4d'};
            padding: 15px 25px;
            font-family: 'Montserrat', sans-serif;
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

        // Slide & Fade in
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        }, 50);

        // Slide & Fade out
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    // --- ĐĂNG KÝ BẢN TIN ---
    const emailInput = document.getElementById('footerEmail');
    const subscribeBtn = document.getElementById('btnFooterSubscribe');

    function handleSubscribe() {
        if (!emailInput) return;
        const email = emailInput.value.trim();

        if (!email) {
            showToast('Vui lòng nhập địa chỉ email của bạn.', false);
            return;
        }

        // Validate định dạng email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Email không đúng định dạng. Vui lòng nhập lại.', false);
            return;
        }

        // Thành công
        showToast('Đăng ký nhận bản tin thành công! Cảm ơn bạn.', true);
        emailInput.value = '';
    }

    if (subscribeBtn) {
        subscribeBtn.onclick = handleSubscribe;
    }

    if (emailInput) {
        emailInput.onkeypress = function(e) {
            if (e.key === 'Enter') {
                handleSubscribe();
            }
        };
    }
});