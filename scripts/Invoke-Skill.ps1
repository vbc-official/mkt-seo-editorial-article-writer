<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-seo-editorial-article-writer.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-seo-editorial-article-writer'
)

$ErrorActionPreference = 'Stop'
$SkillId = '157'
$SkillSlug = 'mkt-seo-editorial-article-writer'
$RepoUrl = 'https://github.com/vbc-official/mkt-seo-editorial-article-writer.git'

$RequiredInputs = @(
    @{ Field = 'Từ khóa chính & Từ khóa phụ'; Detail = 'Từ khóa mục tiêu, Search Intent và danh sách từ khóa ngữ nghĩa liên quan.' },
    @{ Field = 'Đối tượng người đọc & Mục tiêu chuyển đổi'; Detail = 'Người đọc là ai, họ đang gặp khó khăn gì và hành động mong muốn sau khi đọc (CTA).' },
    @{ Field = 'Tư liệu thực tế (E-E-A-T Inputs)'; Detail = 'Trải nghiệm thực tế, số liệu nội bộ, ảnh chụp thật, ý kiến chuyên gia/tác giả đứng tên bài viết.' },
    @{ Field = 'Phân tích Top 5 đối thủ'; Detail = 'Những điểm đối thủ đã làm tốt và những góc nhìn họ còn bỏ sót (Content Gap).' }
)
$Checklist = @(
    'Bản Content Brief hoàn chỉnh (Search Intent, Information Gain, Cấu trúc H1-H3, Từ khóa mục tiêu).',
    'Bài viết hoàn chỉnh chuẩn E-E-A-T kèm Meta Title, Meta Description, Slug URL và FAQ.',
    'Danh sách gợi ý Hình ảnh/Bảng biểu minh họa và vị trí đặt Internal Link + CTA.',
    'Thông tin Author Box và Danh mục nguồn tham khảo minh bạch.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Quy trình viết bài SEO chuyên sâu chuẩn E-E-A-T và ý định tìm kiếm'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
