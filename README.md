# Three AI Agents

Website mẫu kết hợp OpenAI, Gemini và Claude theo quy trình:
1. Ba AI phân tích độc lập song song.
2. Ba AI đọc kết quả và phản biện chéo.
3. Claude làm Moderator đánh giá đồng thuận / bất đồng.
4. OpenAI tổng hợp báo cáo.

## Yêu cầu
- Node.js phiên bản LTS
- API key hợp lệ của OpenAI, Google Gemini và Anthropic
- Model ID đang được tài khoản API của bạn hỗ trợ

## Cài đặt trên Windows
1. Giải nén thư mục dự án.
2. Mở thư mục bằng VS Code.
3. Mở Terminal và chạy `npm install`.
4. Sao chép `.env.example` thành `.env.local`.
5. Điền API key và model ID vào `.env.local`.
6. Chạy `npm run dev`.
7. Mở http://localhost:3000

## Triển khai Vercel
Đưa mã nguồn lên GitHub, import repository vào Vercel, sau đó thêm sáu biến môi trường trong Project Settings > Environment Variables. Không tải `.env.local` lên GitHub.

## Lưu ý
Đây là bản MVP để học tập và thử nghiệm, chưa có đăng nhập, giới hạn chi phí theo người dùng, lưu lịch sử hoặc hàng đợi tác vụ. Mỗi lần gửi gọi nhiều API và có thể phát sinh phí. Không công khai endpoint khi chưa có xác thực và giới hạn sử dụng.
