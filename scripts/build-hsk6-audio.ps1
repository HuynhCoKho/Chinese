$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$root = Split-Path $PSScriptRoot
$out = Join-Path $root 'assets/audio/hsk6'
[IO.Directory]::CreateDirectory($out) | Out-Null
$course = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'data/hsk6-180.json') | ConvertFrom-Json
$clips = @{}
foreach ($q in $course.lessons.content.quiz) {
    if ($q.kind -ne 'listening') { continue }
    $line = $q.audio.Trim()
    $id = [long]2166136261
    foreach ($c in $line.ToCharArray()) { $id = (($id -bxor [int]$c) * 16777619) -band 4294967295L }
    $key = $id.ToString('x8')
    if ($clips.ContainsKey($key) -and $clips[$key] -cne $line) { throw "Collision: $key" }
    $clips[$key] = $line
}
$voice = [System.Speech.Synthesis.SpeechSynthesizer]::new()
$wav = Join-Path ([IO.Path]::GetTempPath()) ("hsk6-" + [guid]::NewGuid() + ".wav")
try {
    $voice.SelectVoice('Microsoft Huihui Desktop')
    $voice.Rate = -1
    $count = 0
    foreach ($key in $clips.Keys) {
        $file = Join-Path $out "$key.mp3"
        if (Test-Path -LiteralPath $file) { continue }
        $voice.SetOutputToWaveFile($wav)
        $voice.Speak($clips[$key])
        $voice.SetOutputToNull()
        ffmpeg -nostdin -v error -n -i $wav -map_metadata -1 -ac 1 -ar 24000 -c:a libmp3lame -b:a 48k $file
        if ($LASTEXITCODE -ne 0) { throw "Encoding failed: $key" }
        $count++
        if ($count % 40 -eq 0) { Write-Output "$count clips created" }
    }
    Write-Output "$($clips.Count) unique clips, $count new"
} finally {
    $voice.Dispose()
    if (Test-Path -LiteralPath $wav) { Remove-Item -LiteralPath $wav }
}
