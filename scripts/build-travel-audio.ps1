$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$root = Split-Path $PSScriptRoot
$out = Join-Path $root 'assets/audio/travel'
[IO.Directory]::CreateDirectory($out) | Out-Null
$lines = node -e "const {lessons}=require('./scripts/export-travel.cjs').build(); for(const {content:c,vocab:v} of lessons){const words=v.map(w=>w[0]);for(const t of [...words,words.join('，')+'。',...c.dialogue.map(d=>d.zh),...c.grammar.map(g=>g.example)])console.log(t)}"
if ($LASTEXITCODE -ne 0) { throw 'Cannot build travel course' }
$clips = @{}
foreach ($line in $lines) {
    $id = [long]2166136261
    foreach ($c in $line.ToCharArray()) { $id = (($id -bxor [int]$c) * 16777619) -band 4294967295L }
    $key = $id.ToString('x8')
    if ($clips.ContainsKey($key) -and $clips[$key] -cne $line) { throw "Collision: $key" }
    $clips[$key] = $line
}
$voice = [System.Speech.Synthesis.SpeechSynthesizer]::new()
$wav = Join-Path ([IO.Path]::GetTempPath()) ("travel-" + [guid]::NewGuid() + ".wav")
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
