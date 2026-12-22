// ============================================================
//  CẤU HÌNH TRANG RVM — sửa ở ĐÂY, không cần đụng file khác.
//  Lưu ý: nếu đổi GIÁ, sửa cả PLANS trong Code.gs (Apps Script)
//  để máy chủ tính đúng giá trị đơn & hoa hồng.
// ============================================================
window.RVM = {
  // URL Web App của Apps Script (Triển khai → Ứng dụng web → URL kết thúc bằng /exec).
  // Để trống: form vẫn hiện, nhưng sẽ hướng khách sang Zalo/hotline.
  api: 'https://script.google.com/macros/s/AKfycby4EbiwE7p5FcrvvgK7-1DhDTo-Lvb7jmIoufhfJQlDPv8BcWp7h_qZ7uTD63lzMcF6jQ/exec',

  hotline: '0918 637 699',
  zalo: 'https://zalo.me/0918637699',
  telegram: 'https://t.me/+84918637699',

  version: '1.5.0',
  download: 'https://github.com/rongvietmedia/rvm-release/releases/download/win-1.5.0/RVM-Setup-1.5.0.exe',

  // Bản Mac (chỉ chip Apple M1 trở lên). Tệp .dmg > 100MB nên nằm ở GitHub Releases (tag mac-x.y.z) của rvm-release.
  // Phát hành bản Mac mới: chạy C:\Users\RVM\tools\phat-hanh-mac.ps1 rồi sửa 2 dòng dưới.
  mac: {
    version: '1.5.0',
    arm64: 'https://github.com/rongvietmedia/rvm-release/releases/download/mac-1.5.0/RVM-Mac-1.5.0-arm64.dmg'
  },

  // Giá theo MÁY (mỗi máy 1 bản quyền). Giá gốc dùng để hiện "tiết kiệm %".
  plans: [
    { id: 'm1', name: '1 tháng', months: 1,  price: 180000,  tag: 'Vào nhẹ, thử thực tế' },
    { id: 'm3', name: '3 tháng', months: 3,  price: 360000,  tag: 'Đủ dài để kênh có dữ liệu' },
    { id: 'y1', name: '1 năm',   months: 12, price: 720000,  tag: 'Cân bằng giá và thời hạn', best: true },
    { id: 'y3', name: '3 năm',   months: 36, price: 1399000, tag: 'Yên tâm dài hạn' }
  ],

  // Khuyến mãi TẶNG THỜI HẠN — PHẢI khớp CFG.PROMOS trong website-backend/Code.gs.
  // Triển khai Code.gs TRƯỚC rồi mới đẩy web (kẻo khách thấy KM mà máy chủ chưa tặng).
  promos: {
    m1: { bonus: 1, until: '2026-12-31', label: 'Tặng thêm 1 tháng' },
    y1: { bonus: 6, until: '2026-12-31', label: 'Tặng thêm 6 tháng' }
  },
  // Gói Đội: gợi ý mua sẵn số máy (giảm theo số lượng do máy chủ tính: 3–9 máy −10%, từ 10 máy −20%).
  team: { machines: 10, plan: 'y1' },

  // Đo lường (assets/tracking.js). Để trống = tắt, không gửi gì.
  // ga4: mã đo lường GA4 dạng 'G-XXXXXXXXXX' · pixel: ID Meta Pixel (dãy số)
  ga4: '',
  pixel: '',

  // Khung chat AI 24/7 (assets/chat.js) — URL máy chủ bot (Cloudflare Worker, xem RVM/chatbot-ai).
  // Để trống = không hiện khung chat. VD: 'https://rvm-bot.<tên>.workers.dev'
  chatApi: 'https://rvm-bot.rvmlogin.workers.dev',

  // Chương trình đối tác
  commission: 40,       // % hoa hồng mặc định trên mỗi đơn ĐÃ THANH TOÁN
  refDays: 60,          // khách bấm link giới thiệu được ghi nhận trong bao nhiêu ngày
  payoutNote: 'Hoa hồng tính trên đơn đã thanh toán, đối soát và chuyển khoản định kỳ cho đối tác.'
};
