# Hướng Dẫn Triển Khai (Deployment)

OmniTool được tích hợp trực tiếp trong monorepo **`l1chtpuls.github.io`** tại thư mục `projects/omnitool/` và deploy tự động lên **`https://l1chtpuls.github.io/projects/omnitool/`**.

---

## 1. Quy trình CI & Deploy tự động

- **CI (`.github/workflows/ci.yml` ở root):** mỗi khi push hoặc mở PR lên `main`, workflow kiểm tra blog, cú pháp JS, test AmLichVN và chạy `npm ci && npm run build` trong `projects/omnitool`.
- **Deploy (`.github/workflows/pages.yml` ở root):** cài Node.js 24, build `projects/omnitool/dist/`, gom cùng site tĩnh gốc vào `_site/` và deploy lên GitHub Pages (chỉ xuất bản `dist/`, không đẩy `src/` hay `node_modules/`).

---

## 2. SPA Routing (`HashRouter`) & đường dẫn tương đối

- `vite.config.ts` sử dụng `base: './'` để mọi asset (`./favicon.svg`, `./assets/*`) hoạt động đúng dưới subpath `/projects/omnitool/`.
- `src/App.tsx` sử dụng `HashRouter` (`/#/:categoryId/:slug`) nên không xung đột với trang `404.html` (`NotFoundium`) của site gốc và F5 bất kỳ đường dẫn công cụ nào đều hoạt động bình thường.
