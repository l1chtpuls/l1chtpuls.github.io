(() => {
  const THEME_KEY = "l1chtpuls-theme";
  const LANG_KEY = "l1chtpuls-lang";
  const root = document.documentElement;

  const savedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme =
    savedTheme ||
    (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  root.dataset.theme = initialTheme;

  let currentLang = localStorage.getItem(LANG_KEY) || "vi";
  root.lang = currentLang;

  const DICT = {
    en: {
      "nav.home": "Home",
      "nav.blog": "Blog",
      "nav.projects": "Projects",
      "nav.about": "About",
      "home.badge": "● Personal Lab · GitHub Pages",
      "home.title": "Hi, I'm l1chtpuls",
      "home.desc": "Personal blog, technical notes, and small interactive web experiments hosted on GitHub Pages.",
      "home.ctaProjects": "Explore Projects →",
      "home.ctaBlog": "Read Blog",
      "home.statApps": "Integrated Apps",
      "home.statTools": "OmniTool Utilities",
      "home.statLang": "Bilingual UI",
      "home.statTheme": "Synced Theme",
      "home.recent": "Recent Posts",
      "home.viewAll": "View all →",
      "home.projects": "Projects",
      "blog.badge": "● Notes & Write-ups",
      "blog.title": "Blog",
      "blog.desc": "Notes, write-ups, and experiments.",
      "blog.search": "Search posts...",
      "post.back": "← Back to Blog",
      "post.loading": "Loading...",
      "projects.badge": "● Showcase · Live Web Apps",
      "projects.title": "Projects",
      "projects.desc": "Small interactive tools and web experiments.",
      "projects.statInt": "Integrated Apps",
      "projects.statExt": "External Tools",
      "projects.statOmni": "OmniTool Utilities",
      "proj.pt.title": "Periodic Table of Elements",
      "proj.pt.desc": "Interactive periodic table with Bohr orbital animations, electron configs, block/state filters, and VI/EN support.",
      "proj.lny.title": "Lunar New Year Countdown",
      "proj.lny.desc": "Tet countdown with falling sakura petals, interactive fireworks canvas, and celebration music.",
      "proj.ny.title": "New Year Countdown",
      "proj.ny.desc": "New Year countdown with interactive fireworks over Hanoi by night and year progress tracker.",
      "proj.al.title": "Âm Lịch Việt Nam (AmLichVN)",
      "proj.al.desc": "Vietnamese Lunar Calendar with month/year view, solar-lunar converter, holidays, and reminders.",
      "proj.omni.title": "OmniTool (50-in-1)",
      "proj.omni.desc": "All-in-one device testing & utility toolkit with 50 browser-based tools built with React and Vite.",
      "proj.2fa.title": "2FA Authenticator",
      "proj.2fa.desc": "Browser-based TOTP two-factor authentication code generator.",
      "proj.coco.title": "CoCo Team (Conan Confession)",
      "proj.coco.desc": "Community portal for Conan Confession Team with submission guidelines and confession rules.",
      "proj.whois.title": "Global WHOIS Lookup",
      "proj.whois.desc": "Look up global domain registration details, DNS records, and IP information.",
      "proj.love.title": "Love Days",
      "proj.love.desc": "Romantic love-day counter with starry night/day canvas, daily quotes, and background music.",
      "404.badge": "● Error 404 · Missing Route",
      "404.title": "This page decayed before you arrived",
      "404.desc": "The URL you requested doesn't exist, was moved, or never existed in this universe.",
      "404.home": "← Back to Home",
      "404.blog": "Read Blog",
      "404.projects": "Explore Projects",
      "404.quickLabel": "Or jump straight to:",
      "404.hint": "Tip: click the Nf tile to cycle neon colors.",
      "about.title": "About Me",
      "about.subtitle": "I'm l1chtpuls — a Mechatronics student with a strong interest in coding, focused on building fast, practical web tools and interactive experiments.",
      "about.buildTitle": "What I Build",
      "about.buildDesc": "Practical, fast, zero-bloat web apps: from OmniTool (50-in-1), AmLichVN, and Periodic Table to festive countdowns and Love Days.",
      "about.stackTitle": "Skills & Tools",
      "about.skillProg": "Programming & Web",
      "about.skillMech": "Mechatronics & CAD",
      "about.timelineTitle": "Journey",
      "about.tl2024": "Started building small interactive web pages such as Love Days, New Year & Lunar New Year countdowns.",
      "about.tl2025": "Developed the interactive Periodic Table explorer and the Vietnamese Lunar Calendar (AmLichVN).",
      "about.tl2026": "Unified all projects and OmniTool (50-in-1) into l1chtpuls.github.io with synced Light/Dark mode, CI/CD, and CodeQL.",
      "about.featuredTitle": "Featured Works",
      "about.featuredDesc": "Quick links to the most active projects hosted right inside this site.",
      "about.featOmni": "50 device diagnostics & daily utilities",
      "about.featAl": "Lunar calendar, converter & reminders",
      "about.featPt": "Interactive Bohr orbitals & filters",
      "about.connectTitle": "Explore & Connect",
      "about.connectDesc": "Check out my repositories on GitHub, read my notes, or try the interactive projects."
    },
    vi: {
      "nav.home": "Trang chủ",
      "nav.blog": "Blog",
      "nav.projects": "Dự án",
      "nav.about": "Giới thiệu",
      "home.badge": "● Phòng thí nghiệm cá nhân · GitHub Pages",
      "home.title": "Xin chào, mình là l1chtpuls",
      "home.desc": "Blog cá nhân, ghi chú kỹ thuật và các dự án web tương tác nhỏ trên GitHub Pages.",
      "home.ctaProjects": "Khám phá Dự án →",
      "home.ctaBlog": "Đọc Blog",
      "home.statApps": "Ứng dụng tích hợp",
      "home.statTools": "Tiện ích OmniTool",
      "home.statLang": "Song ngữ VI / EN",
      "home.statTheme": "Đồng bộ Sáng / Tối",
      "home.recent": "Bài viết mới",
      "home.viewAll": "Xem tất cả →",
      "home.projects": "Dự án",
      "blog.badge": "● Ghi chú & Bài viết",
      "blog.title": "Blog",
      "blog.desc": "Ghi chú, bài viết và các thử nghiệm.",
      "blog.search": "Tìm bài viết...",
      "post.back": "← Quay lại Blog",
      "post.loading": "Đang tải...",
      "projects.badge": "● Trưng bày · Ứng dụng Web",
      "projects.title": "Dự án",
      "projects.desc": "Các công cụ tương tác và thử nghiệm web nhỏ.",
      "projects.statInt": "Ứng dụng tích hợp",
      "projects.statExt": "Liên kết ngoài",
      "projects.statOmni": "Tiện ích OmniTool",
      "proj.pt.title": "Bảng Tuần Hoàn Nguyên Tố Hóa Học",
      "proj.pt.desc": "Bảng tuần hoàn tương tác với mô hình quỹ đạo Bohr, cấu hình electron, lọc theo khối/trạng thái và song ngữ VI/EN.",
      "proj.lny.title": "Đếm Ngược Tết Âm Lịch",
      "proj.lny.desc": "Đếm ngược Tết với hoa anh đào rơi, pháo hoa tương tác và nhạc mừng năm mới.",
      "proj.ny.title": "Đếm Ngược Năm Mới",
      "proj.ny.desc": "Đếm ngược giao thừa với pháo hoa trên nền Hà Nội về đêm và thanh tiến độ năm.",
      "proj.al.title": "Âm Lịch Việt Nam (AmLichVN)",
      "proj.al.desc": "Lịch vạn niên xem tháng/năm, đổi ngày Dương ↔ Âm, ngày lễ và nhắc việc cá nhân.",
      "proj.omni.title": "OmniTool (50-in-1)",
      "proj.omni.desc": "Bộ 50 công cụ kiểm tra thiết bị và tiện ích chạy trực tiếp trên trình duyệt (React + Vite).",
      "proj.2fa.title": "2FA Authenticator",
      "proj.2fa.desc": "Công cụ tạo mã xác thực 2 lớp (TOTP) trực tiếp trên trình duyệt.",
      "proj.coco.title": "CoCo Team (Conan Confession)",
      "proj.coco.desc": "Trang thông tin của Conan Confession Team với quy định và hướng dẫn gửi confession.",
      "proj.whois.title": "Global WHOIS Lookup",
      "proj.whois.desc": "Công cụ tra cứu thông tin tên miền và địa chỉ IP toàn cầu.",
      "proj.love.title": "Love Days (Đếm Ngày Yêu)",
      "proj.love.desc": "Trang đếm ngày yêu với hiệu ứng trái tim/sao băng, trích dẫn ngẫu nhiên và trình phát nhạc.",
      "404.badge": "● Lỗi 404 · Không tìm thấy đường dẫn",
      "404.title": "Trang này đã phân rã trước khi bạn kịp tới",
      "404.desc": "Đường dẫn bạn truy cập không tồn tại, đã được di chuyển hoặc chưa từng xuất hiện.",
      "404.home": "← Về Trang chủ",
      "404.blog": "Đọc Blog",
      "404.projects": "Xem Dự án",
      "404.quickLabel": "Hoặc mở nhanh một ứng dụng:",
      "404.hint": "Mẹo: bấm vào ô Nf để đổi màu neon.",
      "about.title": "Giới thiệu",
      "about.subtitle": "Mình là l1chtpuls — sinh viên ngành Cơ điện tử có niềm hứng thú với lập trình, thích tự tay xây dựng các công cụ web gọn nhẹ, dễ dùng và các thử nghiệm tương tác.",
      "about.buildTitle": "Sản phẩm & Dự án",
      "about.buildDesc": "Những ứng dụng web thực tế, chạy nhanh và gọn nhẹ: từ OmniTool (50-in-1), Âm Lịch Việt Nam, Bảng Tuần Hoàn đến trang đếm ngược & Love Days.",
      "about.stackTitle": "Kỹ năng & Công cụ",
      "about.skillProg": "Lập trình & Web",
      "about.skillMech": "Cơ điện tử & CAD",
      "about.timelineTitle": "Hành trình",
      "about.tl2024": "Bắt đầu làm các trang web tương tác nhỏ như Love Days, đếm ngược Năm mới & Tết Âm lịch.",
      "about.tl2025": "Phát triển Bảng Tuần Hoàn tương tác và Âm Lịch Việt Nam (AmLichVN).",
      "about.tl2026": "Hợp nhất toàn bộ dự án & OmniTool (50-in-1) vào l1chtpuls.github.io, đồng bộ Sáng/Tối, tự động hóa CI/CD & CodeQL.",
      "about.featuredTitle": "Dự án nổi bật",
      "about.featuredDesc": "Truy cập nhanh các ứng dụng tiêu biểu đang chạy trực tiếp trên site.",
      "about.featOmni": "50 công cụ kiểm tra thiết bị & tiện ích",
      "about.featAl": "Lịch vạn niên, đổi ngày & nhắc việc",
      "about.featPt": "Quỹ đạo Bohr tương tác & bộ lọc nhanh",
      "about.connectTitle": "Khám phá & Kết nối",
      "about.connectDesc": "Xem thêm mã nguồn trên GitHub, đọc bài viết trên Blog hoặc trải nghiệm các dự án tương tác."
    }
  };

  const base = document.body.dataset.base || "./";
  const section = document.body.dataset.section || "";

  function applyTranslations() {
    const t = DICT[currentLang] || DICT.en;
    root.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t[key]) el.setAttribute("placeholder", t[key]);
    });
  }

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.className = "site-header";
    headerEl.innerHTML = `
      <div class="container nav-inner">
        <a class="brand" href="${base}index.html">
          <img class="brand-logo" src="${base}assets/img/logo.svg" alt="" width="28" height="28" />
          <span>l1chtpuls</span>
        </a>
        <nav class="nav-links" aria-label="Main navigation">
          <a href="${base}index.html" data-i18n="nav.home" class="${section === "home" ? "active" : ""}">Home</a>
          <a href="${base}blog/index.html" data-i18n="nav.blog" class="${section === "blog" ? "active" : ""}">Blog</a>
          <a href="${base}projects/index.html" data-i18n="nav.projects" class="${section === "projects" ? "active" : ""}">Projects</a>
          <a href="${base}about/index.html" data-i18n="nav.about" class="${section === "about" ? "active" : ""}">About</a>
          <button type="button" id="lang-toggle" class="theme-toggle" aria-label="Switch language"></button>
          <button type="button" id="theme-toggle" class="theme-toggle" aria-label="Toggle light or dark theme"></button>
        </nav>
      </div>
    `;

    const langBtn = document.getElementById("lang-toggle");
    const themeBtn = document.getElementById("theme-toggle");

    const syncButtons = () => {
      const isLight = root.dataset.theme === "light";
      themeBtn.textContent = isLight ? "☀️ Light" : "🌙 Dark";
      themeBtn.setAttribute("aria-pressed", String(isLight));
      langBtn.textContent = currentLang === "vi" ? "🌐 VI" : "🌐 EN";
    };
    syncButtons();

    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "vi" ? "en" : "vi";
      localStorage.setItem(LANG_KEY, currentLang);
      syncButtons();
      applyTranslations();
    });

    themeBtn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      localStorage.setItem(THEME_KEY, next);
      syncButtons();
    });
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    const year = new Date().getFullYear();
    footerEl.className = "site-footer";
    footerEl.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-brand">
          <img src="${base}assets/img/logo.svg" alt="" width="20" height="20" />
          <span>&copy; ${year} <a href="https://github.com/l1chtpuls" target="_blank" rel="noopener noreferrer" style="color:inherit;font-weight:700;">l1chtpuls</a>. All rights reserved.</span>
        </div>
        <div class="footer-links">
          <a href="${base}blog/index.html" data-i18n="nav.blog">Blog</a>
          <a href="${base}projects/index.html" data-i18n="nav.projects">Projects</a>
          <a href="${base}about/index.html" data-i18n="nav.about">About</a>
          <a href="https://github.com/l1chtpuls" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span class="footer-badge">GitHub Pages</span>
        </div>
      </div>
    `;
  }

  applyTranslations();

  // 404 page interactive tile & path display
  const nfPathEl = document.getElementById("nf-path");
  if (nfPathEl) {
    nfPathEl.textContent = window.location.pathname || "/";
  }
  const nfTile = document.getElementById("nf-tile");
  const nfStage = document.getElementById("atom-stage");
  if (nfTile && nfStage) {
    const palette = ["#759fff", "#3aefb6", "#ec77a3", "#ecbe59", "#4cddf3", "#fd8572", "#c686cc"];
    let colorIdx = 0;
    nfTile.addEventListener("click", () => {
      colorIdx = (colorIdx + 1) % palette.length;
      nfStage.style.setProperty("--tile-color", palette[colorIdx]);
    });
  }
})();
