import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
