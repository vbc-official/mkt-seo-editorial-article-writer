# Quy trình viết bài SEO chuyên sâu chuẩn E-E-A-T và ý định tìm kiếm

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-seo-editorial-article-writer` | **Giấy phép:** MIT

Hướng dẫn lập dàn ý chi tiết (Content Brief) và biên soạn bài viết SEO chất lượng cao đáp ứng trọn vẹn Search Intent, thể hiện kinh nghiệm thực tế (Experience), chuyên môn (Expertise), thẩm quyền (Authoritativeness) và độ tin cậy (Trustworthiness).

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Quy trình viết bài SEO chuyên sâu chuẩn E-E-A-T và ý định tìm kiếm** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Cần viết bài Pillar Page, bài hướng dẫn chuyên sâu hoặc bài đánh giá sản phẩm/dịch vụ để cạnh tranh Top 1-3 Google.
- Bài viết cũ do AI hoặc cộng tác viên viết bị đánh giá là nông, thiếu chiều sâu (Thin Content) và không lên hạng.
- Cần quy trình chuẩn để kiểm soát chất lượng bài viết từ khâu nghiên cứu dàn ý đến biên tập xuất bản.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-seo-editorial-article-writer` để thực hiện: Quy trình viết bài SEO chuyên sâu chuẩn E-E-A-T và ý định tìm kiếm."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Quy trình viết bài SEO chuyên sâu chuẩn E-E-A-T và ý định tìm kiếm."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Quy trình viết bài SEO chuyên sâu chuẩn E-E-A-T và ý định tìm kiếm."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Google Search Quality Rater Guidelines (khung E-E-A-T và khái niệm Main Content Quality / Information Gain).
- Luật Sở hữu trí tuệ về quyền tác giả, trích dẫn nguồn hợp pháp và không sao chép nội dung.
- Chuẩn tối ưu On-page SEO hiện đại (Semantic HTML H1-H3, Title/Meta Description, Alt Text, Internal Link).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Từ khóa chính & Từ khóa phụ** | Từ khóa mục tiêu, Search Intent và danh sách từ khóa ngữ nghĩa liên quan. |
| **Đối tượng người đọc & Mục tiêu chuyển đổi** | Người đọc là ai, họ đang gặp khó khăn gì và hành động mong muốn sau khi đọc (CTA). |
| **Tư liệu thực tế (E-E-A-T Inputs)** | Trải nghiệm thực tế, số liệu nội bộ, ảnh chụp thật, ý kiến chuyên gia/tác giả đứng tên bài viết. |
| **Phân tích Top 5 đối thủ** | Những điểm đối thủ đã làm tốt và những góc nhìn họ còn bỏ sót (Content Gap). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Từ khóa chính & Từ khóa phụ": "<Từ khóa mục tiêu, Search Intent và danh sách từ >",
  "Đối tượng người đọc & Mục tiêu chuyển đổi": "<Người đọc là ai, họ đang gặp khó khăn gì và hành>",
  "Tư liệu thực tế (E-E-A-T Inputs)": "<Trải nghiệm thực tế, số liệu nội bộ, ảnh chụp th>",
  "Phân tích Top 5 đối thủ": "<Những điểm đối thủ đã làm tốt và những góc nhìn >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Giải mã Search Intent và Tìm góc nhìn khác biệt (Information Gain)
  - Đọc nhanh Top 5 kết quả Google để nắm cấu trúc kỳ vọng của người tìm kiếm (hướng dẫn từng bước, bảng giá, so sánh, hay checklist).
  - Xác định ít nhất 2 điểm giá trị mới (Information Gain) mà đối thủ chưa có: kinh nghiệm thực chiến tại Việt Nam, bảng tính mẫu, cảnh báo lỗi hay gặp.

### Bước 2: Thiết kế Dàn ý chuẩn ngữ nghĩa (Semantic Outline)
  - Xây dựng cây tiêu đề H1 (1 thẻ duy nhất) -> H2 (các luận điểm lớn) -> H3 (chi tiết từng bước/tiêu chí) logic, không nhảy cấp.
  - Phân bổ vị trí chèn bảng biểu, hộp lưu ý (Callout Box), ảnh minh họa thực tế và 3-5 câu hỏi FAQ cuối bài.

### Bước 3: Viết Mở bài thu hút và Thân bài giàu bằng chứng E-E-A-T
  - Mở bài trong 100-150 từ theo mô hình: Nêu đúng vấn đề người đọc -> Cam kết giá trị bài viết mang lại -> Trả lời nhanh điểm cốt lõi.
  - Thân bài viết câu văn gọn rõ, đoạn ngắn 3-4 dòng, lồng ghép trải nghiệm thực tế ('Khi triển khai thực tế...'), trích dẫn nguồn uy tín và số liệu có năm cập nhật.

### Bước 4: Tối ưu On-page SEO và Điều hướng chuyển đổi tự nhiên
  - Viết thẻ Title (50-60 ký tự, chứa từ khóa chính gần đầu, kích thích nhấp) và Meta Description (140-155 ký tự, nêu lợi ích rõ ràng).
  - Thiết lập URL ngắn gọn không dấu, chèn 3-5 Internal Links với anchor text tự nhiên, tối ưu thẻ Alt ảnh mô tả đúng nội dung ảnh.

### Bước 5: Biên tập, gắn Hồ sơ tác giả và Kiểm tra trước xuất bản
  - Gắn hộp thông tin Tác giả (Author Box) có chuyên môn phù hợp, ngày cập nhật mới nhất và nguồn tham khảo cuối bài.
  - Kiểm tra chính tả, độ mượt tiếng Việt, tính nguyên bản (không trùng lặp) và khả năng hiển thị trên màn hình điện thoại.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc Title Tag: [Từ khóa chính] + [Lợi ích/Góc nhìn khác biệt hoặc Năm] (tối đa 60 ký tự để không bị cắt trên SERP).
- Quy tắc Nhịp điệu đọc trên Mobile: Mỗi đoạn văn tối đa 3-4 câu; cứ 250-300 chữ phải có một yếu tố ngắt nhịp (H2/H3, danh sách, bảng hoặc hình ảnh).
- Quy tắc E-E-A-T thực chất: Phải chỉ ra được 'Ai viết - Dựa trên trải nghiệm/bằng chứng nào - Có nguồn kiểm chứng ở đâu'.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Dùng AI sinh bài hàng loạt không qua biên tập thực tế, văn phong dịch máy cứng nhắc và lặp ý sáo rỗng.
- [!] Nhồi nhét từ khóa chính vô tội vạ vào mọi thẻ H2/H3 làm giảm trải nghiệm đọc và dễ bị Google đánh dấu spam.
- [!] Mở bài lan man kể lể lịch sử khái niệm quá dài khiến người đọc thoát trang trước khi thấy thông tin cần tìm.

### Checklist đầu ra bắt buộc
- [ ] Bản Content Brief hoàn chỉnh (Search Intent, Information Gain, Cấu trúc H1-H3, Từ khóa mục tiêu).
- [ ] Bài viết hoàn chỉnh chuẩn E-E-A-T kèm Meta Title, Meta Description, Slug URL và FAQ.
- [ ] Danh sách gợi ý Hình ảnh/Bảng biểu minh họa và vị trí đặt Internal Link + CTA.
- [ ] Thông tin Author Box và Danh mục nguồn tham khảo minh bạch.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-seo-editorial-article-writer.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-seo-editorial-article-writer` (Windows) hoặc `~/.gemini/config/plugins/mkt-seo-editorial-article-writer` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-seo-editorial-article-writer/` vào `.agents/skills/mkt-seo-editorial-article-writer` hoặc `.claude/skills/mkt-seo-editorial-article-writer`.

### Cấu trúc tệp trong Repository
```text
mkt-seo-editorial-article-writer/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-seo-editorial-article-writer/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
