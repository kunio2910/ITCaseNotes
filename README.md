# IT Case Notes

Sổ tay local để ghi lại, tìm kiếm và tái sử dụng các case hỗ trợ IT cá nhân.

## Chạy nhanh

Mở `index.html` trực tiếp trong trình duyệt, hoặc chạy một static server:

```powershell
python -m http.server 4173
```

Sau đó truy cập `http://localhost:4173`.

## Tính năng MVP

- Danh sách case dạng split-view với panel xem nhanh chi tiết.
- Tìm kiếm toàn văn theo tiêu đề, triệu chứng, nguyên nhân, cách xử lý, tag và mã lỗi.
- Thêm, sửa, nhân bản, xóa mềm, khôi phục và ghim case yêu thích.
- Quản lý danh mục, trạng thái và tag.
- Hỗ trợ lệnh CMD/PowerShell với nút sao chép.
- Xem trước ảnh đính kèm và xuất/khôi phục bản sao lưu JSON.
- Dữ liệu vẫn được lưu cục bộ trong `localStorage` để hỗ trợ offline và đồng bộ thêm lên Google Sheet qua Apps Script Web App.

## Ghi chú triển khai

Đây là ứng dụng static frontend. `app.js` đã cấu hình Apps Script Web App để tải dữ liệu từ Google Sheet khi mở app và đồng bộ các thao tác thêm/sửa/xóa mềm. Dữ liệu trên máy, hàng chờ đồng bộ và bản nháp được giữ qua lần tải lại trang. Xem `FEATURES.md` để sử dụng tìm kiếm chung, mẫu lời nhắn, nhật ký, lịch sử phiên bản và xuất hướng dẫn.

Apps Script cần có các action `bootstrap`, `upsertCase`, `upsertNote` và `upsertCategory`, đồng thời lưu `SPREADSHEET_ID` trong Script Properties. Không đưa client secret hoặc API key vào repository.
