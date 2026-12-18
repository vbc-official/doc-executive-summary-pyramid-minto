<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-executive-summary-pyramid-minto.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-executive-summary-pyramid-minto'
)

$ErrorActionPreference = 'Stop'
$SkillId = '403'
$SkillSlug = 'doc-executive-summary-pyramid-minto'
$RepoUrl = 'https://github.com/vbc-official/doc-executive-summary-pyramid-minto.git'

$RequiredInputs = @(
    @{ Field = 'Decision or Core Message'; Detail = 'The exact recommendation, approval requested, or key takeaway the executive must act on.' },
    @{ Field = 'Audience & Stakes'; Detail = 'Who is reading (CEO, VP Engineering, Board) and what budget, timeline, or risk is at stake.' },
    @{ Field = 'Supporting Evidence'; Detail = 'Verified metrics, cost/benefit numbers, customer data, or technical findings.' },
    @{ Field = 'Target Length'; Detail = 'Page or word budget (typically 250-500 words or 1 page max).' }
)
$Checklist = @(
    '1-page Minto Pyramid executive summary with SCQA intro, BLUF answer, 3-4 MECE pillars, and explicit decision ask.',
    'All claims backed by concrete figures or verified sources.',
    'Skim test passed: bolded headings alone convey the full argument.',
    'Word count within 250-500 words (or requested target).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Writing Executive Summaries Using the Minto Pyramid Principle (BLUF)'
            Category = 'Technical & Business Writing'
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
