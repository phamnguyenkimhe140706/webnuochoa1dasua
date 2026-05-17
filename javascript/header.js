/**
 * DHV PERFUME - SIÊU CẤP RENDER ENGINE (FULL FIX)
 */

// 1. TỰ ĐỘNG CHÈN CSS FONT AWESOME
const faLink = document.createElement("link");
faLink.rel = "stylesheet";
faLink.href = "../assets/fontawesome-free-6.7.2-web/css/all.min.css";
document.head.appendChild(faLink);

// 2. ĐỒNG BỘ GIỎ HÀNG
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((acc, item) => acc + item.quantity, 0);
  const badges = document.querySelectorAll(".cart-badge");
  badges.forEach((badge) => {
    if (badge) {
      badge.innerText = total;
      badge.style.display = total > 0 ? "flex" : "none";
    }
  });
}
window.addEventListener("storage", (e) => {
  if (e.key === "cart") updateCartCount();
});
// Thêm hàm đăng xuất toàn cục
window.logoutUser = function() {
  localStorage.removeItem('currentUser');
  window.location.href = 'trangchu.html';
};

document.addEventListener("DOMContentLoaded", function () {
  // --- MOBILE VIDEO AUTOPLAY & RENDER FIX ---
  const allVideos = document.querySelectorAll("video");
  allVideos.forEach(video => {
    video.setAttribute("playsinline", "true");
    video.setAttribute("webkit-playsinline", "true");
    video.muted = true;
    video.autoplay = true;
    video.loop = true;
    
    // Force play the video
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.log("Muted autoplay blocked, waiting for user interaction.", error);
      });
    }
  });

  const forcePlayVideos = () => {
    allVideos.forEach(video => {
      if (video.paused) {
        video.play().catch(err => console.log("Force play failed:", err));
      }
    });
    document.removeEventListener("touchstart", forcePlayVideos);
    document.removeEventListener("click", forcePlayVideos);
  };
  document.addEventListener("touchstart", forcePlayVideos, { passive: true });
  document.addEventListener("click", forcePlayVideos, { passive: true });

  // --- [A.0] INJECT ACCOUNT DROPDOWN CSS ---
  const userMenuStyle = document.createElement("style");
  userMenuStyle.innerText = `
    .dhv-user-dropdown-container {
        position: relative;
        display: inline-block;
    }
    .dhv-user-dropdown-trigger {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 8px !important;
        font-size: 11px !important;
        letter-spacing: 1.5px !important;
        text-transform: uppercase !important;
        color: #222 !important;
        text-decoration: none !important;
        font-weight: 500 !important;
        transition: all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
        cursor: pointer !important;
        padding: 0 14px !important;
        height: 40px !important;
        min-width: 40px !important;
        border-radius: 20px !important;
        border: 1px solid rgba(0, 0, 0, 0.06) !important;
        background: transparent !important;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02) !important;
        width: auto !important;
    }
    .dhv-user-dropdown-trigger:hover {
        color: #d4af37 !important;
        border-color: rgba(212, 175, 55, 0.4) !important;
        background-color: rgba(212, 175, 55, 0.05) !important;
        transform: translateY(-2px) !important;
        box-shadow: 0 4px 12px rgba(212, 175, 55, 0.15) !important;
    }
    .dhv-user-dropdown-trigger i {
        font-size: 14px !important;
        margin: 0 !important;
        border: none !important;
        background: transparent !important;
    }
    .dhv-user-name-text {
        max-width: 90px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .dhv-user-dropdown-menu {
        position: absolute;
        top: 100%;
        right: 0;
        margin-top: 10px;
        width: 220px;
        background: rgba(10, 10, 10, 0.98);
        border: 1px solid rgba(212, 175, 55, 0.25);
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.8), inset 0 0 20px rgba(212, 175, 55, 0.05);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-radius: 4px;
        opacity: 0;
        visibility: hidden;
        transform: translateY(15px);
        transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        z-index: 99999;
        padding: 12px 0;
    }
    .dhv-user-dropdown-container:hover .dhv-user-dropdown-menu {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    .dhv-user-dropdown-menu a {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 12px !important;
        padding: 12px 20px !important;
        color: #ccc !important;
        text-decoration: none !important;
        font-size: 11px !important;
        letter-spacing: 1px !important;
        text-transform: uppercase !important;
        font-weight: 500 !important;
        transition: all 0.3s ease !important;
        border-left: 2px solid transparent !important;
        
        /* OVERRIDE general circular styles from .icon-list a */
        width: 100% !important;
        height: auto !important;
        border-radius: 0 !important;
        border: none !important;
        background: transparent !important;
        box-shadow: none !important;
        transform: none !important;
    }
    .dhv-user-dropdown-menu a i {
        font-size: 13px !important;
        color: #888 !important;
        transition: all 0.3s ease !important;
        width: 16px !important;
        text-align: center !important;
        margin: 0 !important;
        border: none !important;
        background: transparent !important;
        box-shadow: none !important;
        border-radius: 0 !important;
    }
    .dhv-user-dropdown-menu a:hover {
        color: #d4af37 !important;
        background: rgba(212, 175, 55, 0.04) !important;
        border-left-color: #d4af37 !important;
        padding-left: 24px !important;
    }
    .dhv-user-dropdown-menu a:hover i {
        color: #d4af37 !important;
    }
    .dhv-user-dropdown-divider {
        height: 1px;
        background: rgba(255, 255, 255, 0.08);
        margin: 8px 0;
    }
  `;
  document.head.appendChild(userMenuStyle);

  // --- [A] RENDER HEADER ---
  const headerPlaceholder = document.getElementById("header-placeholder");
  if (headerPlaceholder) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    let userHtml = `
      <div class="dhv-user-dropdown-container hide-mobile">
          <a href="dangnhap.html" class="dhv-user-dropdown-trigger">
              <i class="fa-regular fa-user"></i>
          </a>
          <div class="dhv-user-dropdown-menu">
              <a href="dangnhap.html"><i class="fa-solid fa-right-to-bracket"></i> Đăng nhập</a>
              <a href="dangky.html"><i class="fa-solid fa-user-plus"></i> Đăng ký</a>
              <div class="dhv-user-dropdown-divider"></div>
              <a href="lichsu.html"><i class="fa-solid fa-clock-rotate-left"></i> Lịch sử mua hàng</a>
              <a href="admin.html"><i class="fa-solid fa-user-shield"></i> Trang quản trị</a>
          </div>
      </div>
    `;
    if (currentUser) {
      userHtml = `
        <div class="dhv-user-dropdown-container hide-mobile">
            <a href="javascript:void(0)" class="dhv-user-dropdown-trigger" style="color: #d4af37; font-weight: 600;">
                <i class="fa-solid fa-user"></i>
                <span class="dhv-user-name-text">${currentUser.name}</span>
            </a>
            <div class="dhv-user-dropdown-menu">
                <a href="lichsu.html"><i class="fa-solid fa-clock-rotate-left"></i> Lịch sử mua hàng</a>
                <a href="admin.html"><i class="fa-solid fa-user-shield"></i> Trang quản trị</a>
                <div class="dhv-user-dropdown-divider"></div>
                <a href="javascript:void(0)" onclick="logoutUser()" style="color: #ff4d4d;"><i class="fa-solid fa-right-from-bracket" style="color: #ff4d4d;"></i> Đăng xuất [Thoát]</a>
            </div>
        </div>
      `;
    }

    headerPlaceholder.innerHTML = `
        <div class="dhv-header-wrapper">
            <div class="header-top-row">
                <div class="header-container">
                    <div class="header-left">
                        <img src="../images/logo.png" alt="DHV Logo" class="main-logo">
                    </div>
                    <div class="slogan-text hide-mobile">CHẤT LƯỢNG UY TÍN HÀNG ĐẦU VIỆT NAM</div>
                    <div class="icon-list">
                        <a href="javascript:void(0)" id="search-trigger"><i class="fa-solid fa-magnifying-glass"></i></a>
                        ${userHtml}
                        <a href="cart.html" class="cart-link">
                            <i class="fa-solid fa-bag-shopping"></i>
                            <span class="cart-badge">0</span>
                        </a>
                        <a href="javascript:void(0)" id="menu-btn" class="show-mobile">
                            <i class="fa-solid fa-bars"></i>
                        </a>
                    </div>
                </div>
                <div id="search-form-wrap" class="search-overlay">
                    <i class="fa-solid fa-xmark close-search" id="close-search"></i>
                    <div class="search-form" style="max-width: 800px; margin: 80px auto 20px;">
                        <input type="text" id="search-input" placeholder="TÌM KIẾM MÙI HƯƠNG CỦA RIÊNG BẠN..." autocomplete="off">
                    </div>
                    <!-- Chỗ chứa kết quả tìm kiếm trực tiếp -->
                    <div id="searchResultsList" class="search-results-list"></div>
                </div>
            </div>
            <nav class="header-bottom-nav hide-mobile">
                <div class="header-container">
                    <ul class="main-menu">
                        <li><a href="trangchu.html">TRANG CHỦ</a></li>
                        <li><a href="gioithieu.html">GIỚI THIỆU</a></li>
                        <li><a href="sanpham.html">SẢN PHẨM</a></li>
                        <li><a href="bosuutap.html">BỘ SƯU TẬP</a></li>
                        <li><a href="blog.html">BLOG</a></li>
                        <li><a href="lienhe.html">LIÊN HỆ</a></li>
                    </ul>
                </div>
            </nav>
            <div id="navBar" class="mobile-sidebar">
                <div id="close-menu"><i class="fa-solid fa-xmark"></i></div>
                <ul class="mobile-menu-list">
                    <li><a href="trangchu.html">TRANG CHỦ</a></li>
                    <li><a href="gioithieu.html">GIỚI THIỆU</a></li>
                    <li><a href="sanpham.html">SẢN PHẨM</a></li>
                    <li><a href="bosuutap.html">BỘ SƯU TẬP</a></li>
                    <li><a href="blog.html">BLOG</a></li>
                    <li><a href="lienhe.html">LIÊN HỆ</a></li>
                    <li><a href="lichsu.html">LỊCH SỬ MUA HÀNG</a></li>
                    <li><a href="admin.html">QUẢN TRỊ VIÊN</a></li>
                    <li><a href="dangky.html">ĐĂNG NHẬP / ĐĂNG KÝ</a></li>
                </ul>
            </div>
        </div>`;
    updateCartCount();
  }

  // --- [A.1] ĐÁNH DẤU MENU ACTIVE ---
  const currentPath = window.location.pathname.split('/').pop() || 'trangchu.html';
  const allNavLinks = document.querySelectorAll('.main-menu a, .mobile-menu-list a');
  allNavLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    // Nếu link trùng với trang hiện tại, hoặc đang ở root thì mặc định là trang chủ
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'trangchu.html')) {
      link.classList.add('active');
    }
  });

  // --- [B] RENDER SOCIAL & AI BOX ---
  const socialHTML = `
    <div class="social-buttons">
        <div id="socialList" class="social-list">
            <a href="https://www.facebook.com/share/17VEyMgoGU/" target="_blank" class="social-item fb"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/dhvperfume/" target="_blank" class="social-item ig"><i class="fa-brands fa-instagram"></i></a>
            <a href="javascript:void(0)" id="openAIChat" class="social-item ai"><i class="fa-solid fa-robot"></i></a>
        </div>
        <button id="mainChatBtn" class="main-chat-btn"><i class="fa-solid fa-comment-dots"></i></button>
        <button id="backToTop" class="back-to-top"><i class="fa-solid fa-arrow-up"></i></button>
    </div>
    <div id="aiChatBox" class="ai-chat-box" style="display: none;">
        <div class="chat-header">
            <span>DHV Assistant</span>
            <i class="fa-solid fa-xmark" id="closeChat"></i>
        </div>
        <div id="chatContent" class="chat-content"></div>
        <div class="chat-input">
            <input type="text" id="userInput" placeholder="Thượng khách muốn khám phá hương thơm nào...">
            <button id="sendMessage"><i class="fa-solid fa-paper-plane"></i></button>
        </div>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", socialHTML);

  // --- [C] GÁN SỰ KIỆN CHO MENU MOBILE & SEARCH ---
  const nav = document.getElementById("navBar");
  const menuBtn = document.getElementById("menu-btn");
  const closeMenu = document.getElementById("close-menu");
  const searchTrigger = document.getElementById("search-trigger");
  const searchWrap = document.getElementById("search-form-wrap");
  const closeSearch = document.getElementById("close-search");

  if (menuBtn)
    menuBtn.onclick = (e) => {
      e.stopPropagation();
      nav.classList.add("active");
    };
  if (closeMenu) closeMenu.onclick = () => nav.classList.remove("active");
  if (searchTrigger)
    searchTrigger.onclick = () => searchWrap.classList.add("active");
  if (closeSearch)
    closeSearch.onclick = () => searchWrap.classList.remove("active");

  // --- [D] GÁN SỰ KIỆN CHO NÚT AI & BACK TO TOP ---
  const mainBtn = document.getElementById("mainChatBtn");
  const socialList = document.getElementById("socialList");
  const aiBox = document.getElementById("aiChatBox");
  const btnToTop = document.getElementById("backToTop");

  if (mainBtn && socialList) {
    mainBtn.onclick = (e) => {
      e.stopPropagation();
      socialList.classList.toggle("active");
      mainBtn.querySelector("i").className = socialList.classList.contains(
        "active",
      )
        ? "fa-solid fa-xmark"
        : "fa-solid fa-comment-dots";
    };
  }

  if (document.getElementById("openAIChat")) {
    document.getElementById("openAIChat").onclick = () => {
      // HIỆN CHATBOX
      aiBox.style.display = "flex";

      // ẨN MENU SOCIAL
      socialList.classList.remove("active");

      // ĐỔI ICON NÚT CHAT
      if (mainBtn) {
        mainBtn.querySelector("i").className = "fa-solid fa-comment-dots";
      }

      // AUTO FOCUS INPUT
      if (inputField) {
        inputField.focus();
      }
    };
  }

  if (document.getElementById("closeChat")) {
    document.getElementById("closeChat").onclick = () =>
      (aiBox.style.display = "none");
  }

  if (btnToTop) {
    btnToTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- [E] HÀM XỬ LÝ CHAT AI ---
  const inputField = document.getElementById("userInput");
  const chatContent = document.getElementById("chatContent");
  
  // Lời chào mở đầu lịch sự, tôn kính chuẩn phong thái thượng lưu
  const defaultGreeting = `
    <div class="message bot">
      Kính chào Quý khách! Cảm ơn Quý khách đã ghé thăm DHV Perfume. Tôi là Trợ lý hỗ trợ hương thơm đặc quyền của Quý khách. Hôm nay, Quý khách cần tôi tư vấn nốt hương quyến rũ, ngọt ngào nào hay tìm hiểu thông tin Showroom của hãng ạ?
    </div>
  `;
  // Dùng sessionStorage để giữ chat khi chuyển trang, nhưng sẽ tự động xóa khi đóng tab/trình duyệt
  chatContent.innerHTML = sessionStorage.getItem("dhv_chat") || defaultGreeting;

  function handleSend() {
    if (!inputField || !chatContent) return;

    const userInput = inputField.value.trim();
    const msg = userInput.toLowerCase();

    if (!userInput) return;

    // USER MESSAGE
    chatContent.innerHTML += `
    <div class="message user">
      ${userInput}
    </div>
  `;

    inputField.value = "";
    chatContent.scrollTop = chatContent.scrollHeight;

    // SAVE CHAT
    sessionStorage.setItem("dhv_chat", chatContent.innerHTML);

    const shopInfo = {
      address: "12 Nguyễn Văn Bảo, phường Hạnh Thông TP. Hồ Chí Minh",
      phone: "0363247914",
    };

    const products = [
      {
        name: "Midnight Jasmine",
        price: 3850000,
        cat: "Floral",
        bestSeller: true,
      },
      {
        name: "Oud Immortel",
        price: 5200000,
        cat: "Woody",
        bestSeller: true,
      },
      { name: "Azure Coast", price: 3200000, cat: "Fresh" },
      { name: "Rose Splendide", price: 4100000, cat: "Floral" },
      { name: "Velvet Tobacco", price: 4850000, cat: "Woody" },
      { name: "Golden Amber", price: 6500000, cat: "Oriental" },
      { name: "Citrus Bloom", price: 2900000, cat: "Fresh" },
      { name: "Noir Santal", price: 4400000, cat: "Woody" },
      { name: "White Musk", price: 3100000, cat: "Classic" },
      { name: "Iris Noble", price: 7200000, cat: "Floral" },
      { name: "Spiced Saffron", price: 5800000, cat: "Oriental" },
      { name: "Morning Dew", price: 2750000, cat: "Fresh" },
      { name: "L'orchidée Noire", price: 4500000, cat: "Oriental" },
      { name: "Royal Oud Extreme", price: 5200000, cat: "Woody", bestSeller: true },
      { name: "Velvet Rose", price: 4100000, cat: "Floral" },
      { name: "Amber Gold", price: 4900000, cat: "Oriental" },
      { name: "Fresh Ocean Breeze", price: 3200000, cat: "Fresh" },
    ];

    // TYPING EFFECT
    chatContent.innerHTML += `
    <div class="message ai typing" id="typing">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;

    chatContent.scrollTop = chatContent.scrollHeight;

    setTimeout(() => {
      let botReply = "";

      const formatter = new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      });

      // REMOVE TYPING
      document.getElementById("typing")?.remove();

      // =========================================================
      // SIÊU TRÍ TUỆ AI ENGINE - ĐÁP ỨNG MỌI CÂU HỎI TỰ DO 24/7
      // =========================================================
      const rawMsg = userInput.trim();

      // GIỚI THIỆU / CHÀO HỎI / CHITCHAT NHẸ
      if (
        msg.includes("chào") ||
        msg.includes("hi") ||
        msg.includes("hello") ||
        msg.includes("alo") ||
        msg.includes("ơi") ||
        msg.includes("hey") ||
        msg.includes("bot") ||
        msg.includes("assistant") ||
        msg.includes("ai")
      ) {
        botReply = `Dạ DHV xin chào! Em là Trợ lý AI. Em có thể tư vấn dòng hương Nam, Nữ, Unisex hoặc giải đáp thông tin mua hàng giúp mình ạ.`;
      }
      
      // SHOWROOM / ĐỊA CHỈ
      else if (
        msg.includes("địa chỉ") ||
        msg.includes("ở đâu") ||
        msg.includes("cửa hàng") ||
        msg.includes("showroom") ||
        msg.includes("chi nhánh") ||
        msg.includes("địa điểm") ||
        msg.includes("bản đồ") ||
        msg.includes("map")
      ) {
        botReply = `📍 Showroom DHV Perfume: <strong>${shopInfo.address}</strong> (9:00 - 22:00 hàng ngày). Rất hân hạnh được đón tiếp Quý khách ghé thử mùi trực tiếp!`;
      }
      
      // HOTLINE / ĐIỆN THOẠI / LIÊN HỆ
      else if (
        msg.includes("sđt") ||
        msg.includes("hotline") ||
        msg.includes("liên hệ") ||
        msg.includes("điện thoại") ||
        msg.includes("call") ||
        msg.includes("zalo")
      ) {
        botReply = `📞 Hotline/Zalo hỗ trợ nhanh 24/7: <strong>${shopInfo.phone}</strong>. Quý khách liên hệ để chốt đơn nhanh nhất ạ!`;
      }
      
      // CHÍNH HÃNG / UY TÍN / FAKE
      else if (
        msg.includes("chính hãng") ||
        msg.includes("fake") ||
        msg.includes("giả") ||
        msg.includes("uy tín") ||
        msg.includes("chất lượng") ||
        msg.includes("auth") ||
        msg.includes("real")
      ) {
        botReply = `🛡️ <strong>DHV cam kết chính hãng 100%</strong> (tinh dầu nhập từ Pháp). Phát hiện hàng giả, DHV cam kết <strong>hoàn tiền 200%</strong> ngay lập tức.`;
      }
      
      // GIAO HÀNG / SHIP / ĐỔI TRẢ
      else if (
        msg.includes("ship") ||
        msg.includes("vận chuyển") ||
        msg.includes("giao hàng") ||
        msg.includes("đổi trả") ||
        msg.includes("trả hàng") ||
        msg.includes("lỗi") ||
        msg.includes("freeship")
      ) {
        botReply = `🚚 <strong>Giao hàng & Đổi trả:</strong><br>- <strong>Freeship toàn quốc</strong> cho chai Fullsize (100ml).<br>- Ship hỏa tốc 2h tại TP.HCM.<br>- <strong>Đổi trả miễn phí 7 ngày</strong> nếu có lỗi sản xuất/vận chuyển.`;
      }
      
      // CHIẾT 10ML / DUNG TÍCH
      else if (
        msg.includes("chiết") ||
        msg.includes("10ml") ||
        msg.includes("dùng thử") ||
        msg.includes("size nhỏ") ||
        msg.includes("full") ||
        msg.includes("100ml")
      ) {
        botReply = `🧪 <strong>Dung tích nước hoa DHV:</strong><br>- <strong>Chai Chiết 10ML (450.000đ):</strong> Tiện lợi bỏ túi, dùng thử mùi hương.<br>- <strong>Chai Fullsize 100ML (từ 2.750.000đ):</strong> Vỏ pha lê Obsidian Gold sang trọng.`;
      }

      // ĐỘ LƯU HƯƠNG / BÁM TỎA
      else if (
        msg.includes("lưu hương") ||
        msg.includes("bám tỏa") ||
        msg.includes("lưu mùi") ||
        msg.includes("giữ mùi") ||
        msg.includes("bao lâu") ||
        msg.includes("độ bền")
      ) {
        botReply = `⏳ <strong>Độ lưu hương của nước hoa DHV:</strong><br>- Nồng độ Extrait de Parfum (25-30% tinh dầu nguyên chất).<br>- Lưu hương trên da <strong>8 - 12 giờ</strong>, trên quần áo 24 - 48 giờ.`;
      }
      
      // NƯỚC HOA NAM
      else if (
        msg.includes("nam") ||
        msg.includes("men") ||
        msg.includes("phái mạnh") ||
        msg.includes("mạnh mẽ") ||
        msg.includes("lịch lãm") ||
        msg.includes("quý ông")
      ) {
        botReply = `🧔 <strong>Dòng Nam bán chạy nhất:</strong><br>1. 🪵 <strong>Oud Immortel (5.200k):</strong> Trầm hương & Da thuộc quyền lực.<br>2. 🚬 <strong>Velvet Tobacco (4.850k):</strong> Thuốc lá cao cấp & Mật ong ngọt ấm.<br>3. 🌲 <strong>Noir Santal (4.400k):</strong> Gỗ đàn hương đen lịch lãm.`;
      }
      
      // NƯỚC HOA NỮ
      else if (
        msg.includes("nữ") ||
        msg.includes("women") ||
        msg.includes("phái đẹp") ||
        msg.includes("quyến rũ") ||
        msg.includes("ngọt") ||
        msg.includes("tiểu thư") ||
        msg.includes("bánh bèo") ||
        msg.includes("sexy")
      ) {
        botReply = `💃 <strong>Dòng Nữ bán chạy nhất:</strong><br>1. 🌸 <strong>Midnight Jasmine (3.850k):</strong> Hoa nhài nở đêm quyến rũ.<br>2. 🌹 <strong>Rose Splendide (4.100k):</strong> Hoa hồng Pháp tiểu thư kiêu sa.<br>3. ⚜️ <strong>Iris Noble (7.200k):</strong> Hoa diên vĩ hoàng gia vương giả.`;
      }
      
      // NƯỚC HOA UNISEX
      else if (
        msg.includes("unisex") ||
        msg.includes("cả hai") ||
        msg.includes("nam nữ")
      ) {
        botReply = `✨ <strong>Dòng Unisex được ưa chuộng:</strong><br>1. 🌊 <strong>Azure Coast (3.200k):</strong> Gió biển Địa Trung Hải sảng khoái.<br>2. 🍯 <strong>Golden Amber (6.500k):</strong> Hổ phách vàng vương giả trầm ấm.<br>3. 🕊️ <strong>White Musk (3.100k):</strong> Xạ hương trắng tinh khiết thanh sạch.`;
      }
      
      // NHÓM HƯƠNG GỖ
      else if (
        msg.includes("gỗ") ||
        msg.includes("woody") ||
        msg.includes("trầm") ||
        msg.includes("ấm") ||
        msg.includes("mùa đông") ||
        msg.includes("mùa thu")
      ) {
        botReply = `🪵 <strong>Nhóm hương Gỗ trầm ấm (Woody):</strong><br>- Oud Immortel (5.200k) - Trầm hương quý tộc.<br>- Velvet Tobacco (4.850k) - Thuốc lá & Mật ong.<br>- Noir Santal (4.400k) - Gỗ đàn hương lịch lãm.`;
      }
      
      // NHÓM HƯƠNG HOA
      else if (
        msg.includes("hoa") ||
        msg.includes("floral") ||
        msg.includes("nhài") ||
        msg.includes("hồng") ||
        msg.includes("tiệc") ||
        msg.includes("hẹn hò")
      ) {
        botReply = `🌸 <strong>Nhóm hương Hoa ngọt ngào (Floral):</strong><br>- Midnight Jasmine (3.850k) - Hoa nhài quyến rũ.<br>- Rose Splendide (4.100k) - Hoa hồng Pháp tiểu thư.<br>- Iris Noble (7.200k) - Hoa diên vĩ vương giả.`;
      }
      
      // NHÓM HƯƠNG MÁT
      else if (
        msg.includes("mát") ||
        msg.includes("fresh") ||
        msg.includes("biển") ||
        msg.includes("mùa hè") ||
        msg.includes("nắng") ||
        msg.includes("cam") ||
        msg.includes("chanh") ||
        msg.includes("citrus")
      ) {
        botReply = `🍋 <strong>Nhóm hương Tươi Mát (Fresh/Citrus):</strong><br>- Azure Coast (3.200k) - Gió biển khơi mát lạnh.<br>- Citrus Bloom (2.900k) - Cam bưởi chùm sảng khoái.<br>- Morning Dew (2.750k) - Cỏ cây đẫm sương mai sạch sẽ.`;
      }

      // ĐẮT NHẤT
      else if (
        msg.includes("đắt nhất") ||
        msg.includes("cao nhất") ||
        msg.includes("luxury nhất") ||
        msg.includes("xịn nhất")
      ) {
        botReply = `👑 Đắt đỏ và vương giả nhất là dòng <strong>Iris Noble (7.200.000đ)</strong> chiết xuất hoa Diên Vĩ tím hoàng gia, vỏ nạm vàng gold tinh xảo.`;
      }
      
      // RẺ NHẤT
      else if (
        msg.includes("rẻ nhất") ||
        msg.includes("thấp nhất") ||
        msg.includes("học sinh") ||
        msg.includes("sinh viên") ||
        msg.includes("giá tốt")
      ) {
        botReply = `🌱 Giá tốt nhất là dòng <strong>Morning Dew (2.750.000đ)</strong>. Ngoài ra bạn có thể trải nghiệm tất cả dòng hương phiên bản <strong>Chiết 10ML (chỉ 450.000đ)</strong> nhé.`;
      }
      
      // BÁN CHẠY NHẤT
      else if (
        msg.includes("bán chạy") ||
        msg.includes("best seller") ||
        msg.includes("nhiều nhất") ||
        msg.includes("hot nhất")
      ) {
        botReply = `🏆 Bán chạy nhất hiện tại: <strong>Midnight Jasmine</strong> (cho Nữ - 3.850k) và <strong>Oud Immortel</strong> (cho Nam - 5.200k). Đều có sẵn bản Chiết 10ML (450k) ạ!`;
      }

      // TÌM SẢN PHẨM TRỰC TIẾP
      else {
        let found = products.find((p) => msg.includes(p.name.toLowerCase()));
        
        if (found) {
          botReply = `🌸 <strong>Nước hoa: ${found.name}</strong><br>- Nhóm hương: <strong>${found.cat}</strong><br>- Giá 100ML: <strong>${formatter.format(found.price)}</strong><br>- Giá Chiết 10ML: <strong>450.000đ</strong><br>Sản phẩm sẵn hàng tại showroom ạ.`;
        } 
        // ==========================================================
        // DYNAMIC GENERAL AI GENERATOR (Concise Fallback)
        // ==========================================================
        else {
          const generalReplies = [
            `Dạ em là Trợ lý AI của DHV. Về câu hỏi "${rawMsg}", em xin chia sẻ là mùi hương DHV luôn sẵn sàng tôn vinh phong cách riêng của bạn. Quý khách cần em tư vấn thêm dòng nước hoa Nam, Nữ hay chính sách nào khác không ạ?`,
            `Dạ em đã nhận được tin nhắn "${rawMsg}" của mình ạ! Em có thể giúp Quý khách tìm kiếm tông hương Nam mạnh mẽ (Oud Immortel) hay Nữ quyến rũ ngọt ngào (Midnight Jasmine) bán chạy nhất hôm nay được không ạ?`,
            `Cảm ơn Quý khách đã chia sẻ với em về "${rawMsg}"! Hiện tại em chuyên hỗ trợ tư vấn các dòng nước hoa Pháp cao cấp nồng độ Extrait de Parfum. Quý khách muốn tìm mùi hương mát lạnh mùa hè hay trầm ấm mùa đông ạ?`
          ];
          botReply = generalReplies[Math.floor(Math.random() * generalReplies.length)];
        }
      }

      // AI MESSAGE
      chatContent.innerHTML += `
      <div class="message ai">
        ${botReply}
      </div>
    `;

      // AUTO SCROLL
      chatContent.scrollTop = chatContent.scrollHeight;

      // SAVE CHAT
      sessionStorage.setItem("dhv_chat", chatContent.innerHTML);
    }, 1000);
  }

  if (document.getElementById("sendMessage")) {
    document.getElementById("sendMessage").onclick = handleSend;
  }
  if (inputField) {
    inputField.onkeypress = (e) => {
      if (e.key === "Enter") handleSend();
    };
  }
  /* ================= SEARCH PRODUCT & SHOP INFO ENGINE ================= */
  const perfumes = [
    { id: 1, name: "Midnight Jasmine", price: 3850000, cat: "Floral", img: "../images/sp2.jpg" },
    { id: 2, name: "Oud Immortel", price: 5200000, cat: "Woody", img: "../images/sp1.jpg" },
    { id: 3, name: "Azure Coast", price: 3200000, cat: "Fresh", img: "../images/sp3.jpg" },
    { id: 4, name: "Rose Splendide", price: 4100000, cat: "Floral", img: "../images/sp7.jpg" },
    { id: 5, name: "Velvet Tobacco", price: 4850000, cat: "Woody", img: "../images/sp4.jpg" },
    { id: 6, name: "Golden Amber", price: 6500000, cat: "Oriental", img: "../images/sp5.jpg" },
    { id: 7, name: "Citrus Bloom", price: 2900000, cat: "Fresh", img: "../images/sp6.jpg" },
    { id: 8, name: "Noir Santal", price: 4400000, cat: "Woody", img: "../images/sp12.jpg" },
    { id: 9, name: "White Musk", price: 3100000, cat: "Classic", img: "../images/sp8.jpg" },
    { id: 10, name: "Iris Noble", price: 7200000, cat: "Floral", img: "../images/sp9.jpg" },
    { id: 11, name: "Spiced Saffron", price: 5800000, cat: "Oriental", img: "../images/sp10.webp" },
    { id: 12, name: "Morning Dew", price: 2750000, cat: "Fresh", img: "../images/sp11.jpg" },
    { id: 13, name: "L'orchidée Noire", price: 4500000, cat: "Oriental", img: "../images/tc6.jpg" },
    { id: 14, name: "Royal Oud Extreme", price: 5200000, cat: "Woody", img: "../images/tc10.jpg" },
    { id: 15, name: "Velvet Rose", price: 4100000, cat: "Floral", img: "../images/tc11.jpg" },
    { id: 16, name: "Amber Gold", price: 4900000, cat: "Oriental", img: "../images/tc12.jpg" },
    { id: 17, name: "Fresh Ocean Breeze", price: 3200000, cat: "Fresh", img: "../images/tc13.jpg" }
  ];

  const searchInput = document.getElementById("search-input");
  const searchResultsList = document.getElementById("searchResultsList");

  if (searchInput && searchResultsList) {
    // Thêm CSS Animation cho Live Search kết quả xuất hiện mượt mà
    const searchStyle = document.createElement("style");
    searchStyle.innerText = `
      @keyframes searchFadeIn {
        from { opacity: 0; transform: translateY(15px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(searchStyle);

    // Reset giao diện tìm kiếm ban đầu
    searchResultsList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #555; font-size: 11px; letter-spacing: 2px; font-family: 'Montserrat', sans-serif; text-transform: uppercase; margin-top: 40px;">GÕ TÊN SẢN PHẨM HOẶC THÔNG TIN CỬA HÀNG (ĐỊA CHỈ, HOTLINE, CHÍNH HÃNG, SHIP...)</p>`;

    searchInput.addEventListener("input", function () {
      const query = searchInput.value.toLowerCase().trim();

      if (query === "") {
        searchResultsList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #555; font-size: 11px; letter-spacing: 2px; font-family: 'Montserrat', sans-serif; text-transform: uppercase; margin-top: 40px;">GÕ TÊN SẢN PHẨM HOẶC THÔNG TIN CỬA HÀNG (ĐỊA CHỈ, HOTLINE, CHÍNH HÃNG, SHIP...)</p>`;
        return;
      }

      let resultsHTML = "";

      // 1. Kiểm tra tìm kiếm thông tin shop
      if (query.includes("địa chỉ") || query.includes("ở đâu") || query.includes("cửa hàng") || query.includes("showroom") || query.includes("bản đồ") || query.includes("map")) {
        resultsHTML += `
          <div class="result-item shop-info-card" style="grid-column: 1/-1; background: rgba(255,255,255,0.02); border: 1px solid rgba(212,175,55,0.25); padding: 35px 25px; text-align: center; border-radius: 4px; animation: searchFadeIn 0.5s ease forwards; color: #fff;">
              <span style="font-size: 9px; color: #d4af37; letter-spacing: 3px; font-family: 'Montserrat', sans-serif;">📍 SHOWROOM CHÍNH THỨC</span>
              <h3 style="font-family: 'Playfair Display', serif; font-size: 20px; color: #fff; margin: 15px 0 10px; font-weight: 500;">12 NGUYỄN VĂN BẢO, P. HẠNH THÔNG, TP. HCM</h3>
              <p style="color: #888; font-size: 12px; max-width: 550px; margin: 0 auto 20px; line-height: 1.6; font-family: 'Montserrat', sans-serif;">Không gian chế tác và trưng bày những dòng hương độc bản dành riêng cho quý khách (Mở cửa 9:00 - 22:00 hàng ngày).</p>
              <a href="https://maps.app.goo.gl/MNLkpjH7t4jtFziQ7" target="_blank" style="display: inline-block; padding: 12px 30px; border: 1px solid #d4af37; color: #d4af37; text-decoration: none; font-size: 9px; letter-spacing: 2px; text-transform: uppercase; font-family: 'Montserrat', sans-serif; transition: all 0.3s;" onmouseover="this.style.background='#d4af37';this.style.color='#000';" onmouseout="this.style.background='transparent';this.style.color='#d4af37';">XEM TRÊN BẢN ĐỒ GOMAP</a>
          </div>
        `;
      }
      
      if (query.includes("hotline") || query.includes("sđt") || query.includes("điện thoại") || query.includes("liên hệ") || query.includes("phone") || query.includes("zalo")) {
        resultsHTML += `
          <div class="result-item shop-info-card" style="grid-column: 1/-1; background: rgba(255,255,255,0.02); border: 1px solid rgba(212,175,55,0.25); padding: 35px 25px; text-align: center; border-radius: 4px; animation: searchFadeIn 0.5s ease forwards; color: #fff;">
              <span style="font-size: 9px; color: #d4af37; letter-spacing: 3px; font-family: 'Montserrat', sans-serif;">📞 HOTLINE ĐẶC QUYỀN CSKH</span>
              <h3 style="font-family: 'Playfair Display', serif; font-size: 26px; color: #fff; margin: 15px 0 10px; font-weight: 500; letter-spacing: 1px;">0363 247 914</h3>
              <p style="color: #888; font-size: 12px; max-width: 550px; margin: 0 auto 20px; line-height: 1.6; font-family: 'Montserrat', sans-serif;">Liên hệ ngay qua đường dây nóng hoặc kết nối Zalo để nhận tư vấn đặc quyền, lên đơn quà tặng doanh nghiệp hoặc đặt giao hàng hỏa tốc 24/7.</p>
              <a href="tel:0363247914" style="display: inline-block; padding: 12px 30px; border: 1px solid #d4af37; color: #d4af37; text-decoration: none; font-size: 9px; letter-spacing: 2px; text-transform: uppercase; font-family: 'Montserrat', sans-serif; transition: all 0.3s;" onmouseover="this.style.background='#d4af37';this.style.color='#000';" onmouseout="this.style.background='transparent';this.style.color='#d4af37';">GỌI HOTLINE LIÊN HỆ</a>
          </div>
        `;
      }

      if (query.includes("chính hãng") || query.includes("fake") || query.includes("giả") || query.includes("auth") || query.includes("uy tín") || query.includes("chất lượng") || query.includes("thật") || query.includes("xuất xứ")) {
        resultsHTML += `
          <div class="result-item shop-info-card" style="grid-column: 1/-1; background: rgba(255,255,255,0.02); border: 1px solid rgba(212,175,55,0.25); padding: 35px 25px; text-align: center; border-radius: 4px; animation: searchFadeIn 0.5s ease forwards; color: #fff;">
              <span style="font-size: 9px; color: #d4af37; letter-spacing: 3px; font-family: 'Montserrat', sans-serif;">🛡️ UY TÍN & CAM KẾT CHẤT LƯỢNG</span>
              <h3 style="font-family: 'Playfair Display', serif; font-size: 20px; color: #fff; margin: 15px 0 10px; font-weight: 500;">CAM KẾT CHÍNH HÃNG 100% - ĐỀN TRẢ 200%</h3>
              <p style="color: #888; font-size: 12px; max-width: 600px; margin: 0 auto; line-height: 1.6; font-family: 'Montserrat', sans-serif;">Toàn bộ sản phẩm nước hoa tại DHV Perfume đều được sản xuất từ nguyên liệu tinh dầu thiên nhiên cao cấp nhập khẩu trực tiếp từ vùng Grasse (Pháp) - thủ phủ nước hoa thế giới. Đảm bảo an toàn và nồng độ Extrait de Parfum bám tỏa xuất sắc. Đền tiền gấp đôi nếu phát hiện sản phẩm giả mạo.</p>
          </div>
        `;
      }

      if (query.includes("ship") || query.includes("vận chuyển") || query.includes("giao hàng") || query.includes("freeship") || query.includes("đổi trả") || query.includes("trả hàng")) {
        resultsHTML += `
          <div class="result-item shop-info-card" style="grid-column: 1/-1; background: rgba(255,255,255,0.02); border: 1px solid rgba(212,175,55,0.25); padding: 35px 25px; text-align: center; border-radius: 4px; animation: searchFadeIn 0.5s ease forwards; color: #fff;">
              <span style="font-size: 9px; color: #d4af37; letter-spacing: 3px; font-family: 'Montserrat', sans-serif;">🚚 CHÍNH SÁCH VẬN CHUYỂN & ĐỔI TRẢ KHÁCH HÀNG</span>
              <h3 style="font-family: 'Playfair Display', serif; font-size: 20px; color: #fff; margin: 15px 0 10px; font-weight: 500;">MIỄN PHÍ VẬN CHUYỂN & ĐỔI TRẢ 7 NGÀY MÙI HƯƠNG</h3>
              <p style="color: #888; font-size: 12px; max-width: 600px; margin: 0 auto; line-height: 1.6; font-family: 'Montserrat', sans-serif;">Miễn phí giao hàng hỏa tốc trong vòng 2 giờ tại nội thành TP.HCM, giao hàng toàn quốc chỉ từ 2-3 ngày. Quý khách được quyền đổi trả sản phẩm hoàn toàn miễn phí trong vòng 7 ngày kể từ khi nhận hàng nếu cảm nhận mùi hương không ưng ý hoặc gặp lỗi hư hỏng đóng chai.</p>
          </div>
        `;
      }

      // 2. Tìm kiếm sản phẩm phù hợp
      const matched = perfumes.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.cat.toLowerCase().includes(query)
      );

      if (matched.length > 0) {
        resultsHTML += matched.map(p => `
          <a href="chitiet.html?id=${p.id}" class="result-item" style="animation: searchFadeIn 0.4s ease forwards;">
              <div class="img-box">
                  <img src="${p.img}" alt="${p.name}">
              </div>
              <div class="result-info">
                  <span class="cat">${p.cat.toUpperCase()}</span>
                  <span class="name">${p.name}</span>
                  <span class="price">${p.price.toLocaleString('vi-VN')} VNĐ</span>
              </div>
          </a>
        `).join('');
      }

      // 3. Hiển thị thông báo khi không tìm thấy kết quả gì
      if (resultsHTML === "") {
        searchResultsList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; font-size: 12px; font-family: 'Montserrat', sans-serif; margin-top: 40px; letter-spacing: 0.5px;">Dạ DHV chưa tìm thấy mùi hương hay thông tin phù hợp với từ khóa của quý khách. Quý khách vui lòng thử lại với từ khóa khác ạ!</p>`;
      } else {
        searchResultsList.innerHTML = resultsHTML;
      }
    });

    // Vẫn duy trì chuyển hướng khi nhấn Enter để xem bộ lọc đầy đủ
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        const keyword = searchInput.value.trim();
        if (keyword !== "") {
          window.location.href = `sanpham.html?search=${encodeURIComponent(keyword)}`;
        }
      }
    });
  }
});
