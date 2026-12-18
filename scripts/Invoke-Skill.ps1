<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-sprint-planning-capacity-hygiene.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-sprint-planning-capacity-hygiene'
)

$ErrorActionPreference = 'Stop'
$SkillId = '262'
$SkillSlug = 'pmg-sprint-planning-capacity-hygiene'
$RepoUrl = 'https://github.com/vbc-official/pmg-sprint-planning-capacity-hygiene.git'

$RequiredInputs = @(
    @{ Field = 'Team Roster & Availability'; Detail = 'Engineers'' PTO, holidays, on-call rotation, and any non-sprint commitments for the upcoming sprint.' },
    @{ Field = 'Historical Velocity & Carryover'; Detail = 'Last 3 to 5 sprints'' completed points/count and typical unplanned interrupt load.' },
    @{ Field = 'Top Prioritized Backlog Items'; Detail = 'Candidate stories and bugs ordered by priority for the next 1 to 2 sprints.' },
    @{ Field = 'Target Sprint Goal'; Detail = 'Proposed 1-sentence outcome the team wants to achieve by sprint end.' }
)
$Checklist = @(
    'Net capacity calculation sheet accounting for PTO, on-call, and bug buffer.',
    'Clear 1-sentence Sprint Goal aligned with product priorities.',
    'Committed sprint backlog where 100% of items pass Definition of Ready and size ceiling.',
    'Mid-sprint scope-change rule and WIP limits agreed by the team.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'High-Signal Sprint Planning, Estimation, and Backlog Refinement'
            Category = 'Product Management & Agile'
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
