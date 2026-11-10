# DESIGN.md — New Tab Todo

## Brief
- **Sản phẩm:** extension Chrome thay trang New Tab bằng dashboard cá nhân (todo, nhắc lặp lại cả nhà, thói quen, link nhanh). Lưu trong máy.
- **Cho ai:** một người hay quên việc, mở tab mới liên tục; nhắc việc theo dõi cả nhà (Tôi / Vợ / Con).
- **Việc chính:** (1) mở tab là biết hôm nay làm gì, việc nào quá hạn trong 2–3 giây; (2) ghi nhanh việc vừa nhớ ra; (3) thỉnh thoảng sắp việc theo tuần/tháng.
- **Nền tảng:** máy tính, laptop 1280–1440px. Màn hẹp chỉ cần không vỡ.

## Phong cách
- Giữ phong cách sẵn có: ảnh nền + khung kính mờ (`bg-surface/55 backdrop-blur-xl`), card trắng `rounded-2xl` không bóng.
- Màu nhấn do người dùng chọn trong Cài đặt (`--brand`). Quá hạn hổ phách, quan trọng đỏ, xong xanh lá.
- Font Be Vietnam Pro (`src/index.css`).

## Màn đã dựng
- **New Tab chính — phương án A "Hôm nay là trang đầu"** (10/11/2026): header có tab Hôm nay / Kế hoạch;
  tab Hôm nay = widget Hôm nay 2/3 trái + cột phải Link nhanh, Nhắc lặp lại, Thói quen; tab Kế hoạch = Todo Board/Lịch cả bề ngang.
