# Chức năng sổ tay Helpdesk

## Thiết lập và tra cứu

- Menu Thiết lập gồm Danh mục (tên và icon) và Mẫu case (thêm/sửa/xóa). Mẫu có tên, danh mục, thiết bị, hệ điều hành, triệu chứng, nguyên nhân, xử lý, lệnh và kết quả. Mẫu đã xóa không ảnh hưởng case đã tạo.
- Danh sách Case, Ghi chú, Kiến thức có sáu kiểu sắp xếp theo ngày tạo, tên hoặc danh mục, theo hai chiều. Lựa chọn được nhớ riêng cho từng danh sách trên trình duyệt.
- Nhãn Đã kiểm chứng ở cạnh trái ngôi sao yêu thích.
- Kiến thức có URL tham khảo HTTP/HTTPS. Khung iframe chỉ tải khi bấm Xem trang nhúng; luôn có liên kết mở tab mới vì website có thể chặn nhúng. Khung có sandbox và không gửi referrer.
- Case và Ghi chú cũng có ô URL tham khảo tùy chọn. Chi tiết chỉ hiển thị khu vực trang web khi URL hợp lệ đã được nhập; Ghi chú và Kiến thức không có chức năng đánh dấu kiểm chứng.
- Thiết lập cho phép xóa danh mục. Nếu danh mục đang được dùng, nội dung được hỏi xác nhận và chuyển về “Khác”; danh mục mặc định “Khác” được giữ lại.
- Thiết lập được đồng bộ bằng bản ghi dành riêng `itcn-settings-v1` trong Notes, ẩn khỏi danh sách và thùng rác. Metadata chứa danh mục, icon và mẫu. Không xóa/sửa bản ghi này trực tiếp trong Sheet. Backup phiên bản 3 chứa cả icon và mẫu, vẫn đọc được backup cũ.

- Mẫu case: trong Thêm/Chỉnh sửa case, chọn mẫu Windows, Máy in, Mạng / Internet hoặc Microsoft 365 rồi bấm Áp dụng mẫu. Nội dung đang nhập chỉ được thay sau khi xác nhận.
- Liên kết: trong chi tiết case, ghi chú hoặc kiến thức, chọn Chỉnh liên kết, đánh dấu các nội dung và Lưu liên kết. Liên kết là một chiều; có thể mở trực tiếp nội dung được liên kết.
- Đã xem gần đây: lưu tối đa 12 nội dung được mở chi tiết, riêng từng trình duyệt. Nội dung đã xóa được ẩn khỏi lịch sử.
- Kiểm chứng: đánh dấu hoặc bỏ kiểm chứng tại chi tiết; thẻ danh sách hiển thị nhãn. Khi lưu sửa nội dung, trạng thái kiểm chứng được xóa để người dùng kiểm tra lại.
- Kiến thức: nằm giữa Ghi chú và Yêu thích, hỗ trợ danh sách, tìm kiếm, thêm/sửa, ảnh/tệp, yêu thích, nhân bản và xóa mềm. Biểu mẫu không có lệnh và kết quả.

## Lưu và đồng bộ

Kiến thức dùng sheet Notes hiện có và được phân loại bằng `kind=knowledge`. Các trường mở rộng `kind`, `verifiedAt`, `linkedIds` được đóng gói trong một phần tử `type=itcn-metadata`, `version=1` của cột JSON `attachments`. Ứng dụng tách phần tử này khỏi ảnh/tệp khi đọc dữ liệu. Cách này không yêu cầu thay đổi header hoặc triển khai lại Apps Script; không chỉnh sửa/xóa phần tử metadata bằng tay trong Sheet. Các file JSON sao lưu vẫn chứa trường mở rộng trực tiếp trên đối tượng.

## Không gian làm việc

- Thanh tìm kiếm chung hỗ trợ Case, Ghi chú, Kiến thức và Lời nhắn. Dùng Ctrl/Cmd + K để mở tìm kiếm, lọc loại nội dung, danh mục hoặc kiểm chứng. Từ khóa khớp được tô sáng, kể cả khi nhập không dấu. Có thể đặt tên, lưu, mở và xóa bộ lọc thường dùng trên trình duyệt.
- Nút Ghi nhanh tạo case đang xác minh từ tiêu đề, danh mục và mô tả. Dán ảnh chụp màn hình bằng Ctrl + V trong biểu mẫu nhanh hoặc biểu mẫu case/ghi chú, hoặc chọn tệp ảnh.
- Case, ghi chú, kiến thức và lời nhắn có bản nháp tự lưu trên trình duyệt. Khu vực Tiếp tục công việc cho phép mở lại hoặc xóa bản nháp, đồng thời mở nhanh case đang xác minh.
- Dữ liệu đã tải và hàng chờ đồng bộ được lưu trên trình duyệt để phục hồi sau khi tải lại. Thay đổi chưa đồng bộ được giữ khi tải dữ liệu từ Sheet. Ứng dụng thử lại khi có mạng hoặc qua nút đồng bộ trên thanh công cụ. Trạng thái lưu được hiển thị cho từng bản ghi.
- Khi chạy qua HTTPS hoặc localhost, giao diện được lưu ngoại tuyến bằng service worker sau lần mở có mạng. Có thể tải lại ứng dụng khi mất mạng sau khi bộ nhớ đệm được chuẩn bị.
- Chế độ Danh sách gọn rút gọn phần mô tả trong danh sách case và ghi chú. Trên điện thoại, bộ lọc mở qua nút Bộ lọc và các mục Kiến thức, Yêu thích, Thiết lập, Cài đặt nằm trong menu Thêm. Chạm một case để mở trang chi tiết.

## Mẫu lời nhắn

- Tìm tiêu đề/nội dung không dấu, lọc theo nhóm và ghim sổ thường dùng lên đầu. Có thể chuyển giữa thẻ sổ và danh sách, mở sổ để xem tiêu đề đầy đủ.
- Khi tạo hoặc sửa sổ, nhập tên nhóm hoặc chọn nhóm có sẵn. Nội dung hỗ trợ biến như `{Tên người nhận}`, `{Thiết bị}`, `{Thời gian}` hoặc tên trường tùy chọn trong dấu ngoặc nhọn.
- Bấm Sao chép trên mẫu có biến để điền các trường và xem trước. Nội dung sao chép là văn bản đã thay biến.

## Tiến độ và hướng dẫn

- Checklist trong case nhớ trạng thái từng bước, kể cả các bước có cùng nội dung. Nhật ký xử lý lưu thời gian, thao tác đã thử và kết quả.
- Lịch sử chỉnh sửa lưu tối đa 15 phiên bản nội dung cho một bản ghi. Có thể xem phần khác nhau và khôi phục nội dung. Tệp đính kèm hiện tại được giữ khi khôi phục phiên bản.
- Nút Xuất hướng dẫn ở chi tiết case/ghi chú cho chọn nội dung, lệnh, hình ảnh và nhật ký. Có thể tải Markdown hoặc mở hộp thoại in của trình duyệt để in/lưu PDF.
- Tiến độ, nhật ký, phiên bản, nhóm lời nhắn và trạng thái ghim dùng cùng metadata trong cột attachments để tương thích Apps Script hiện tại. Bản nháp và bộ lọc đã lưu thuộc từng trình duyệt.

## Kiểm thử

`node --check app.js` và `node tests/workspace-features.cjs`.

`node tests/development-features.cjs` kiểm tra các luồng nâng cấp bằng Chromium và API giả lập, gồm ngoại tuyến, bản nháp, tìm kiếm, mẫu lời nhắn, tiến độ, lịch sử, xuất hướng dẫn và giao diện điện thoại.

Kiểm thử giao diện dùng Edge headless và Playwright trong runtime Codex trên máy hiện tại; API được giả lập, không ghi dữ liệu thật lên Google Sheet.
