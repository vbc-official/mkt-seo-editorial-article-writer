#!/usr/bin/env python3
"""Python runner and input validator for mkt-seo-editorial-article-writer."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "157",
  "slug": "mkt-seo-editorial-article-writer",
  "title": "Quy trình viết bài SEO chuyên sâu chuẩn E-E-A-T và ý định tìm kiếm",
  "description": "Hướng dẫn lập dàn ý chi tiết (Content Brief) và biên soạn bài viết SEO chất lượng cao đáp ứng trọn vẹn Search Intent, thể hiện kinh nghiệm thực tế (Experience), chuyên môn (Expertise), thẩm quyền (Authoritativeness) và độ tin cậy (Trustworthiness).",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Từ khóa chính & Từ khóa phụ",
      "detail": "Từ khóa mục tiêu, Search Intent và danh sách từ khóa ngữ nghĩa liên quan."
    },
    {
      "field": "Đối tượng người đọc & Mục tiêu chuyển đổi",
      "detail": "Người đọc là ai, họ đang gặp khó khăn gì và hành động mong muốn sau khi đọc (CTA)."
    },
    {
      "field": "Tư liệu thực tế (E-E-A-T Inputs)",
      "detail": "Trải nghiệm thực tế, số liệu nội bộ, ảnh chụp thật, ý kiến chuyên gia/tác giả đứng tên bài viết."
    },
    {
      "field": "Phân tích Top 5 đối thủ",
      "detail": "Những điểm đối thủ đã làm tốt và những góc nhìn họ còn bỏ sót (Content Gap)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Giải mã Search Intent và Tìm góc nhìn khác biệt (Information Gain)",
      "actions": [
        "Đọc nhanh Top 5 kết quả Google để nắm cấu trúc kỳ vọng của người tìm kiếm (hướng dẫn từng bước, bảng giá, so sánh, hay checklist).",
        "Xác định ít nhất 2 điểm giá trị mới (Information Gain) mà đối thủ chưa có: kinh nghiệm thực chiến tại Việt Nam, bảng tính mẫu, cảnh báo lỗi hay gặp."
      ]
    },
    {
      "stepTitle": "Thiết kế Dàn ý chuẩn ngữ nghĩa (Semantic Outline)",
      "actions": [
        "Xây dựng cây tiêu đề H1 (1 thẻ duy nhất) -> H2 (các luận điểm lớn) -> H3 (chi tiết từng bước/tiêu chí) logic, không nhảy cấp.",
        "Phân bổ vị trí chèn bảng biểu, hộp lưu ý (Callout Box), ảnh minh họa thực tế và 3-5 câu hỏi FAQ cuối bài."
      ]
    },
    {
      "stepTitle": "Viết Mở bài thu hút và Thân bài giàu bằng chứng E-E-A-T",
      "actions": [
        "Mở bài trong 100-150 từ theo mô hình: Nêu đúng vấn đề người đọc -> Cam kết giá trị bài viết mang lại -> Trả lời nhanh điểm cốt lõi.",
        "Thân bài viết câu văn gọn rõ, đoạn ngắn 3-4 dòng, lồng ghép trải nghiệm thực tế ('Khi triển khai thực tế...'), trích dẫn nguồn uy tín và số liệu có năm cập nhật."
      ]
    },
    {
      "stepTitle": "Tối ưu On-page SEO và Điều hướng chuyển đổi tự nhiên",
      "actions": [
        "Viết thẻ Title (50-60 ký tự, chứa từ khóa chính gần đầu, kích thích nhấp) và Meta Description (140-155 ký tự, nêu lợi ích rõ ràng).",
        "Thiết lập URL ngắn gọn không dấu, chèn 3-5 Internal Links với anchor text tự nhiên, tối ưu thẻ Alt ảnh mô tả đúng nội dung ảnh."
      ]
    },
    {
      "stepTitle": "Biên tập, gắn Hồ sơ tác giả và Kiểm tra trước xuất bản",
      "actions": [
        "Gắn hộp thông tin Tác giả (Author Box) có chuyên môn phù hợp, ngày cập nhật mới nhất và nguồn tham khảo cuối bài.",
        "Kiểm tra chính tả, độ mượt tiếng Việt, tính nguyên bản (không trùng lặp) và khả năng hiển thị trên màn hình điện thoại."
      ]
    }
  ],
  "rules": [
    "Quy tắc Title Tag: [Từ khóa chính] + [Lợi ích/Góc nhìn khác biệt hoặc Năm] (tối đa 60 ký tự để không bị cắt trên SERP).",
    "Quy tắc Nhịp điệu đọc trên Mobile: Mỗi đoạn văn tối đa 3-4 câu; cứ 250-300 chữ phải có một yếu tố ngắt nhịp (H2/H3, danh sách, bảng hoặc hình ảnh).",
    "Quy tắc E-E-A-T thực chất: Phải chỉ ra được 'Ai viết - Dựa trên trải nghiệm/bằng chứng nào - Có nguồn kiểm chứng ở đâu'."
  ],
  "pitfalls": [
    "Dùng AI sinh bài hàng loạt không qua biên tập thực tế, văn phong dịch máy cứng nhắc và lặp ý sáo rỗng.",
    "Nhồi nhét từ khóa chính vô tội vạ vào mọi thẻ H2/H3 làm giảm trải nghiệm đọc và dễ bị Google đánh dấu spam.",
    "Mở bài lan man kể lể lịch sử khái niệm quá dài khiến người đọc thoát trang trước khi thấy thông tin cần tìm."
  ],
  "checklist": [
    "Bản Content Brief hoàn chỉnh (Search Intent, Information Gain, Cấu trúc H1-H3, Từ khóa mục tiêu).",
    "Bài viết hoàn chỉnh chuẩn E-E-A-T kèm Meta Title, Meta Description, Slug URL và FAQ.",
    "Danh sách gợi ý Hình ảnh/Bảng biểu minh họa và vị trí đặt Internal Link + CTA.",
    "Thông tin Author Box và Danh mục nguồn tham khảo minh bạch."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
