# Hành trình gom 6 dự án web & OmniTool (50-in-1) về một repo GitHub Pages

Trước đây, các dự án nhỏ của mình nằm rải rác ở nhiều repository khác nhau: mỗi nơi một kiểu giao diện, một cách lưu Dark/Light riêng, và một quy trình deploy riêng. Nhân dịp đổi tên người dùng sang **`l1chtpuls`**, mình quyết định dọn lại toàn bộ và gom hết về một mối tại [l1chtpuls.github.io](https://l1chtpuls.github.io/).

## 1. Cấu trúc tổng thể

Mục tiêu của mình là giữ **site gốc nhẹ và dễ bảo trì**, đồng thời vẫn chạy được cả ứng dụng React/Vite mà không ảnh hưởng tới các trang tĩnh:

- **Trang chính, Blog, Dự án, Giới thiệu, 404:** thuần HTML, CSS và Vanilla JS (zero-build).
- **6 dự án tích hợp trong `projects/`:**
  - **OmniTool (50-in-1):** React 18 + TypeScript + Vite + Tailwind CSS.
  - **Âm Lịch Việt Nam (AmLichVN):** lịch tháng/năm, đổi ngày Dương ↔ Âm, nhắc việc JSON, có unit test riêng.
  - **Bảng Tuần Hoàn:** mô phỏng quỹ đạo Bohr, cấu hình electron, lọc theo khối/trạng thái.
  - **Đếm ngược Tết Âm lịch & Năm mới:** hiệu ứng canvas hoa anh đào, pháo hoa và âm thanh Web Audio.
  - **Love Days:** đếm ngày yêu với nền ngày/đêm và trình phát nhạc.

## 2. Xử lý khi tích hợp OmniTool vào subpath

Đưa một ứng dụng SPA dùng Vite vào thư mục con `/projects/omnitool/` có hai điểm quan trọng cần chỉnh để không xung đột với site gốc:

1. **Chuyển `BrowserRouter` sang `HashRouter`:** nhờ vậy F5 ở bất kỳ công cụ nào đều hoạt động ổn định mà không cần đụng tới trang `404.html` của site gốc.
2. **Đổi `base: './'` và build trong GitHub Actions:** workflow `pages.yml` chỉ xuất bản `projects/omnitool/dist/` cùng các file tĩnh vào `_site/`, nên mã nguồn `src/` hay `node_modules/` không bị đẩy lên bản web.

Ngoài ra, việc bỏ import `* as Icons from 'lucide-react'` trong `DynamicIcon.tsx` để chuyển sang map 51 icon thực tế đang dùng đã giúp chunk icon giảm từ **795 kB xuống còn 34 kB** (giảm gần **96%**).

## 3. Đồng bộ giao diện Sáng / Tối & Song ngữ

Thay vì mỗi dự án tự lưu một khóa `localStorage` riêng như trước (`amlich-theme`, `love_theme`…), toàn bộ site và cả 6 dự án con giờ đều đọc chung:

- `l1chtpuls-theme` — đồng bộ chế độ **Light / Dark**.
- `l1chtpuls-lang` — đồng bộ ngôn ngữ **VI / EN** (trang chính, Bảng Tuần Hoàn, Love Days).

Tất cả các trang chính cũng dùng chung một bộ thiết kế: hero dot-grid dịu mắt, gradient nhẹ, thẻ bo tròn đồng bộ và một file logo/avatar duy nhất (`assets/img/logo.svg`).

## 4. Tự động kiểm tra bảo mật với CodeQL

Một bài học thực tế trong quá trình nâng cấp là đừng chủ quan với các thao tác xử lý HTML/DOM từ chuỗi người dùng:

- Trong **Blog**, mọi dữ liệu động (`title`, `date`, `summary`, `tags`) đều được escape bằng `escapeHtml()` trước khi đưa vào `innerHTML`.
- Trong **AmLichVN**, danh sách nhắc việc cá nhân đã chuyển sang tạo phần tử DOM thuần (`createElement` + `textContent`).
- Trong công cụ lọc thẻ HTML của **OmniTool**, thay vì dùng regex lọc thẻ hoặc `DOMParser`, mình chuyển sang bộ quét ký tự một lượt (`O(n)`) để vừa sạch lỗi CodeQL vừa xử lý đúng cả dấu nháy bên trong thuộc tính.

## Tiếp theo?

Mình sẽ tiếp tục viết thêm ghi chú về **Cơ điện tử** (Arduino, PLC, MATLAB, SolidWorks), các mẹo tối ưu web tĩnh và cập nhật thêm công cụ mới cho OmniTool.
