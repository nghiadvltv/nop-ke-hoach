// DANH SÁCH GIÁO VIÊN THEO TỔ
// Mỗi dòng: Tên tổ: Họ tên 1; Họ tên 2; ...
// Sửa danh sách: sửa trực tiếp các dòng dưới đây, giữ nguyên dấu hai chấm và dấu chấm phẩy.
window.DANH_SACH = `
Tổ Khoa học tự nhiên: Phạm Thị Hoa; Trần Văn Hoà; Phạm Văn Nhất; Đào Mai Phương; Trần Thọ Quyết; Nguyễn Thị Thuận; Trần Thị Phương Thảo; Nguyễn Thị Thu Thủy
Tổ Khoa học xã hội: Hoàng Thị Thúy Anh; Nguyễn Thị Phương Anh; Vũ Thị Hương; Hoàng Thị Ngọc; Phạm Thị Thảo; Nguyễn Thị Thắng; Trần Thị Thu Thủy; Nguyễn Thị Thùy Trang; Trần Thị Thanh Xuân; Nguyễn Thị Yến
Tổ Ngoại ngữ: Đàm Nhật Duy; Nguyễn Thu Hiền; Nguyễn Thị Hương; Vũ Thị Lan Hương; Vũ Thị Thanh Thủy; Vũ Quốc Việt
Tổ Ngữ văn: Phạm Thị Lan Anh; Nguyễn Văn Linh; Phùng Thị Nhã; Đinh Thị Mai Phương; Vũ Thị Quyên; Nguyễn Thị Ánh Tuyết; Tống Thị Tuyết
Tổ Toán – Tin: Hoàng Văn An; Đặng Tuấn Anh; Phạm Thanh Bình; Bùi Thị Thu Huyền; Đào Thị Thu Hà; Đỗ Thị Thanh Nhàn; Nguyễn Đình Phong; Mai Thị Trang
`;

// FILE MẪU RIÊNG CỦA TỪNG GIÁO VIÊN (nằm trong thư mục "mau")
// Mỗi file đã có sẵn các lớp được phân công và số tiết/tuần thực tế.
// Giáo viên không có trong danh sách này sẽ không thấy nút tải file mẫu.
window.MAU = {
  "Phạm Thị Hoa": "mau/gv-3133412175.xlsx",
  "Trần Văn Hoà": "mau/gv-3122769900.xlsx",
  "Phạm Văn Nhất": "mau/gv-3121595300.xlsx",
  "Đào Mai Phương": "mau/gv-3193846100.xlsx",
  "Trần Thọ Quyết": "mau/gv-3102909529.xlsx",
  "Nguyễn Thị Thuận": "mau/gv-3120201502.xlsx",
  "Trần Thị Phương Thảo": "mau/gv-3102174621.xlsx",
  "Nguyễn Thị Thu Thủy": "mau/gv-3103051693.xlsx",
  "Hoàng Thị Thúy Anh": "mau/gv-3101607004.xlsx",
  "Nguyễn Thị Phương Anh": "mau/gv-3102860804.xlsx",
  "Vũ Thị Hương": "mau/gv-3101212757.xlsx",
  "Hoàng Thị Ngọc": "mau/gv-3103309915.xlsx",
  "Phạm Thị Thảo": "mau/gv-3101212824.xlsx",
  "Nguyễn Thị Thắng": "mau/gv-3103120320.xlsx",
  "Trần Thị Thu Thủy": "mau/gv-3121615558.xlsx",
  "Nguyễn Thị Thùy Trang": "mau/gv-0103042416.xlsx",
  "Trần Thị Thanh Xuân": "mau/gv-3106993768.xlsx",
  "Nguyễn Thị Yến": "mau/gv-3103310905.xlsx",
  "Đàm Nhật Duy": "mau/gv-3120472742.xlsx",
  "Nguyễn Thu Hiền": "mau/gv-3102869836.xlsx",
  "Nguyễn Thị Hương": "mau/gv-3103120322.xlsx",
  "Vũ Thị Lan Hương": "mau/gv-3101208809.xlsx",
  "Vũ Thị Thanh Thủy": "mau/gv-3102174626.xlsx",
  "Vũ Quốc Việt": "mau/gv-3121942980.xlsx",
  "Phạm Thị Lan Anh": "mau/gv-3103023311.xlsx",
  "Nguyễn Văn Linh": "mau/gv-3193846088.xlsx",
  "Phùng Thị Nhã": "mau/gv-3105744936.xlsx",
  "Đinh Thị Mai Phương": "mau/gv-3103295263.xlsx",
  "Vũ Thị Quyên": "mau/gv-3102886425.xlsx",
  "Nguyễn Thị Ánh Tuyết": "mau/gv-3102860794.xlsx",
  "Tống Thị Tuyết": "mau/gv-3106127035.xlsx",
  "Hoàng Văn An": "mau/gv-3102860805.xlsx",
  "Đặng Tuấn Anh": "mau/gv-3133350891.xlsx",
  "Phạm Thanh Bình": "mau/gv-3121335093.xlsx",
  "Bùi Thị Thu Huyền": "mau/gv-3103004085.xlsx",
  "Đào Thị Thu Hà": "mau/gv-3163695249.xlsx",
  "Đỗ Thị Thanh Nhàn": "mau/gv-3121904800.xlsx",
  "Nguyễn Đình Phong": "mau/gv-3108093698.xlsx",
  "Mai Thị Trang": "mau/gv-3127622057.xlsx"
};
