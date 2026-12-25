# CLB Đạp xe Thanh Bình — Website Demo

> **Lưu ý bản quyền:** Đây là **trang web mẫu (demo) thuộc sản phẩm của [NK làm web](https://nklamweb.com)**, được xây dựng nhằm minh họa giao diện, trải nghiệm người dùng và tốc độ tải cho mô hình cộng đồng / câu lạc bộ thể thao. Toàn bộ nội dung lịch trình, số liệu thành viên và thông tin liên hệ trên trang mang tính chất minh họa.

- **Bản demo trực tuyến:** [https://xe-dap.nklamweb.com](https://xe-dap.nklamweb.com)
- **Đơn vị thiết kế & phát triển:** [NK làm web](https://nklamweb.com)

---

## Tổng quan dự án

Website giới thiệu **CLB Đạp xe Thanh Bình** — cộng đồng yêu thích đạp xe, rèn luyện sức khỏe và khám phá thiên nhiên tại TP. Hồ Chí Minh và Đông Nam Bộ. Dự án được thiết kế theo phong cách biên tập tối giản, tông màu thiên nhiên dịu mắt (`#F6F5EF` / `#244B38`), tối ưu hiển thị và trải nghiệm trên cả máy tính lẫn thiết bị di động.

## Các trang & tính năng chính

- **Trang chủ (`/`)**:
  - Banner Hero trình chiếu tự động 3 khung cảnh với hiệu ứng chuyển cảnh mượt và thanh tiến trình hình người đạp xe 2D.
  - Thư viện câu chuyện 3 cột mở rộng tương tác (`StoryGallery`).
  - Danh sách hành trình sắp tới với bố cục 3 ảnh cắt xéo đồng bộ desktop & mobile.
  - Khu vực hành trình đã qua theo tab năm (2026 / 2025 / 2024).
- **Về chúng tôi (`/ve-chung-toi`)**: Câu chuyện hình thành, triết lý hoạt động, các mốc phát triển và tinh thần cộng đồng.
- **Hành trình (`/hanh-trinh`)**: Danh mục 7 cung đường kèm bộ lọc theo chủ đề (`Tất cả`, `Hồ & Ngoại ô`, `Ven biển`, `Rừng xanh`) và thông số gọn gàng trên di động.
- **Chi tiết hành trình (`/hanh-trinh/[slug]`)**: Bản đồ lộ trình 2D, 4 chặng đường, thông tin hậu cần và danh sách đồ cần chuẩn bị.
- **Lịch trình (`/lich-trinh`)**: Bảng lịch chạy cuối tuần, bộ đếm chỗ ngồi còn trống, tab Thành viên / Khách mời và biểu mẫu đăng ký tương tác.
- **Liên hệ & Biểu phí (`/lien-he`)**: 3 gói thành viên (tự động chọn gói vào biểu mẫu đăng ký), thông tin điểm hẹn và biểu mẫu liên hệ có kiểm tra dữ liệu đầu vào.
- **Trải nghiệm chung**: Thanh thông báo bản quyền `.demo-notice`, menu mobile trượt mượt, nút cuộn lên đầu trang tự động nhích lên tránh che chữ bản quyền trên di động, custom selectbox mượt mà và bộ favicon đa kích thước.

## Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router) & React 19
- **Ngôn ngữ:** TypeScript
- **Giao diện & CSS:** Tailwind CSS v4
- **Hiệu ứng chuyển động:** Motion (`motion/react`)
- **Biểu tượng:** Lucide React
- **Phông chữ:** Google Fonts (`Commissioner`, `Crimson Pro`, `Spline Sans Mono`, `Be Vietnam Pro`)

## Hướng dẫn chạy local

### 1. Cài đặt phụ thuộc

```bash
npm install
```

### 2. Chạy môi trường phát triển

```bash
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

### 3. Build & kiểm tra kiểu dữ liệu

```bash
npm run lint
npm run build
npm run start
```

---

Sản phẩm giao diện mẫu được thiết kế và thực hiện bởi **[NK làm web](https://nklamweb.com)**.
