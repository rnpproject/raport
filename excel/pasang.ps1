# Pemasang Aplikasi Raport PAUD - memasukkan makro ke file Excel dasar memakai Excel di komputer ini.
$ErrorActionPreference = 'Stop'
$dir  = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = Join-Path $dir 'Aplikasi_Raport_PAUD_dasar.xlsx'
$out  = Join-Path $dir 'Aplikasi Raport PAUD.xlsm'
$mods = @('modUtil','modCetak','modWord','modData','modBankData')
$buttons = @(
    @('SEKOLAH','F14:G14','Pilih logo sekolah','PilihLogo','p'),
    @('SEKOLAH','F15:G15','Hapus logo','HapusLogo','s'),
    @('SEKOLAH','F31:G32','Terapkan pengaturan','PerbaruiTampilan','p'),
    @('SEKOLAH','F41:G42','Bersihkan data','Bersihkan','d'),
    @('MURID','B3','Tambah murid','TambahMurid','p'),
    @('MURID','C3:D3','Hapus murid','HapusMurid','d'),
    @('MURID','E3:F3','Impor dari file lama','ImporDariFileLama','s'),
    @('NILAI','B3','Periksa data','PeriksaData','p'),
    @('NILAI','C3:E3','Perbarui daftar murid','PerbaruiDaftarMurid','s'),
    @('NILAI','F3:I3','Salin level dari baris atas','SalinLevel','s'),
    @('NILAI','J3:M3','Terapkan level ke semua murid','TerapkanSemua','s'),
    @('BANK','A3','Kembalikan ke bawaan','KembalikanBank','d'),
    @('CETAK','G3:H3','< Sebelumnya','MuridSebelumnya','s'),
    @('CETAK','K3:L3','Berikutnya >','MuridBerikutnya','p'),
    @('CETAK','N6','Pratinjau Raport (PDF)','PratinjauPdf','p'),
    @('CETAK','N7','Pratinjau Cetak (Excel)','PratinjauExcel','s'),
    @('CETAK','N9','Unduh PDF murid ini','UnduhPdfMurid','p'),
    @('CETAK','N10','Unduh Word murid ini','UnduhWordMurid','p'),
    @('CETAK','N11','Unduh PDF semua murid (digabung)','UnduhPdfSemua','s'),
    @('CETAK','N12:N13','Unduh Word semua murid (digabung)','UnduhWordSemua','s'),
    @('CETAK','N14:N15','Unduh semua (satu file per murid)','UnduhSemuaPerMurid','s')
)
function Warna($hex) { $r=[Convert]::ToInt32($hex.Substring(0,2),16); $g=[Convert]::ToInt32($hex.Substring(2,2),16); $b=[Convert]::ToInt32($hex.Substring(4,2),16); return ($r + 256*$g + 65536*$b) }
$style = @{ 'p'=@('0F766E','FFFFFF','0F766E'); 's'=@('E6F4F1','0F766E','0F766E'); 'd'=@('FDECEF','9F1239','9F1239') }

$regPaths = @()
$oldVals = @{}
$excel = $null; $wb = $null
try {
    if (-not (Test-Path $src)) { throw "File Aplikasi_Raport_PAUD_dasar.xlsx tidak ditemukan di folder ini. Pastikan ZIP sudah diekstrak (Extract All), bukan dijalankan dari dalam ZIP." }
    foreach ($m in $mods) { if (-not (Test-Path (Join-Path $dir "vba\$m.bas"))) { throw "File makro vba\$m.bas tidak ditemukan." } }
    try { Get-ChildItem -Path $dir -Recurse -File | Unblock-File -ErrorAction SilentlyContinue } catch {}
    $work = Join-Path $env:TEMP 'raport_paud_pasang'
    New-Item -ItemType Directory -Force -Path $work | Out-Null
    $srcTmp = Join-Path $work 'dasar.xlsx'
    $outTmp = Join-Path $work 'hasil.xlsm'
    Copy-Item $src $srcTmp -Force
    if (Test-Path $outTmp) { Remove-Item $outTmp -Force }
    Write-Host '1/5  Mengizinkan sementara pemasangan makro ke Excel ...'
    foreach ($v in '16.0','15.0','14.0') {
        $k = "HKCU:\Software\Microsoft\Office\$v\Excel\Security"
        if (-not (Test-Path $k)) { New-Item -Path $k -Force | Out-Null }
        $old = (Get-ItemProperty -Path $k -Name AccessVBOM -ErrorAction SilentlyContinue).AccessVBOM
        $oldVals[$k] = $old
        Set-ItemProperty -Path $k -Name AccessVBOM -Value 1 -Type DWord
        $regPaths += $k
    }
    Write-Host '2/5  Membuka Excel ...'
    $excel = New-Object -ComObject Excel.Application
    $excel.Visible = $false
    $excel.DisplayAlerts = $false
    $wb = $excel.Workbooks.Open($srcTmp, 0, $false)
    Write-Host '3/5  Memasang makro ...'
    $vbp = $wb.VBProject
    foreach ($m in $mods) { [void]$vbp.VBComponents.Import((Join-Path $dir "vba\$m.bas")) }
    Write-Host '4/5  Memasang tombol ...'
    $prot = @{}
    foreach ($ws in $wb.Worksheets) { $prot[$ws.Name] = $ws.ProtectContents; if ($ws.ProtectContents) { $ws.Unprotect() } }
    foreach ($b in $buttons) {
        $ws = $wb.Worksheets.Item($b[0]); $rg = $ws.Range($b[1])
        if ($b[0] -eq 'CETAK' -and ($b[1] -eq 'G3:H3' -or $b[1] -eq 'K3:L3')) {
            $h=[Math]::Min(26, $rg.Height-6)
            $l=$rg.Left+3; $t=$rg.Top+($rg.Height-$h)/2; $w=$rg.Width-6
        } elseif ($b[0] -eq 'CETAK') {
            $h=[Math]::Min(32, $rg.Height-6)
            $l=$rg.Left+6; $t=$rg.Top+($rg.Height-$h)/2; $w=$rg.Width-12
        } elseif ($b[0] -eq 'SEKOLAH' -and ($b[1] -eq 'F31:G32' -or $b[1] -eq 'F41:G42')) {
            $l=$rg.Left+3; $t=$rg.Top+3; $w=$rg.Width-6; $h=[Math]::Min(36, $rg.Height-6)
        } else {
            $l=$rg.Left+3; $t=$rg.Top+3; $w=$rg.Width-6; $h=[Math]::Min(28, $rg.Height-6)
        }
        $s = $ws.Shapes.AddShape(5, $l, $t, $w, $h)
        $c = $style[$b[4]]
        $s.Name = 'Btn_' + $b[3]
        $s.Fill.ForeColor.RGB = (Warna $c[0])
        $s.Line.ForeColor.RGB = (Warna $c[2])
        $s.Line.Weight = 1.25
        $s.TextFrame2.VerticalAnchor = 3
        if ($b[0] -eq 'CETAK' -and ($b[1] -eq 'G3:H3' -or $b[1] -eq 'K3:L3')) {
            $s.TextFrame2.MarginLeft = 3
            $s.TextFrame2.MarginRight = 3
            $s.TextFrame2.TextRange.Font.Size = [float]9
        } else {
            $s.TextFrame2.MarginLeft = 6
            $s.TextFrame2.MarginRight = 6
            $s.TextFrame2.TextRange.Font.Size = $(if ($b[0] -eq 'CETAK') { [float]9.5 } else { [float]10 })
        }
        $s.TextFrame2.MarginTop = 2
        $s.TextFrame2.MarginBottom = 2
        $s.TextFrame2.TextRange.Text = $b[2]
        $s.TextFrame2.TextRange.ParagraphFormat.Alignment = 2
        $s.TextFrame2.TextRange.Font.Bold = -1
        $s.TextFrame2.TextRange.Font.Fill.ForeColor.RGB = (Warna $c[1])
        $s.TextFrame2.WordWrap = -1
        $s.OnAction = $b[3]
        $s.Locked = $false
    }
    $logoFile = Join-Path $dir 'logo-default.png'
    if (Test-Path $logoFile) {
        foreach ($slot in @(
            @('SEKOLAH','Sk_LogoArea'),
            @('CETAK','Cetak_LogoSampul'),
            @('CETAK','Cetak_LogoKop')
        )) {
            $wLogo = $wb.Worksheets.Item($slot[0])
            $nmShape = 'Logo_' + $slot[1]
            try { $wLogo.Shapes.Item($nmShape).Delete() } catch {}
            $rgLogo = $wb.Names.Item($slot[1]).RefersToRange
            $pic = $wLogo.Shapes.AddPicture($logoFile, 0, -1, $rgLogo.Left, $rgLogo.Top, -1, -1)
            $pic.LockAspectRatio = -1
            $r1 = ($rgLogo.Width - 6) / $pic.Width
            $r2 = ($rgLogo.Height - 6) / $pic.Height
            $rasio = [Math]::Min($r1, $r2)
            $pic.Width = $pic.Width * $rasio
            $pic.Left = $rgLogo.Left + ($rgLogo.Width - $pic.Width) / 2
            $pic.Top = $rgLogo.Top + ($rgLogo.Height - $pic.Height) / 2
            $pic.Name = $nmShape
            $pic.Placement = 2
        }
    }
    $excel.CalculateFull()
    foreach ($ws in $wb.Worksheets) { if ($prot[$ws.Name]) { $ws.Protect([System.Reflection.Missing]::Value, $false, $true, $true) } }
    $wb.Worksheets.Item('PETUNJUK').Activate()
    Write-Host '5/5  Menyimpan sebagai .xlsm ...'
    if (Test-Path $out) { Remove-Item $out -Force }
    $wb.SaveAs($out, 52)
    $wb.Close($false); $wb = $null
    Write-Host ''
    Write-Host 'SELESAI. Aplikasi siap dipakai:' -ForegroundColor Green
    Write-Host $out -ForegroundColor Green
    Write-Host 'Buka file itu, klik Enable Content, lalu ikuti sheet PETUNJUK.'
}
catch {
    Write-Host ''
    Write-Host 'GAGAL memasang aplikasi:' -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ('Rincian: ' + $_.InvocationInfo.PositionMessage) -ForegroundColor DarkRed
    Write-Host 'Jika pesannya menyebut akses VBProject, buka Excel > File > Options > Trust Center > Trust Center Settings > Macro Settings, lalu centang "Trust access to the VBA project object model", dan jalankan ulang.'
}
finally {
    try { if ($wb) { $wb.Close($false) } } catch {}
    try { if ($excel) { $excel.Quit() } } catch {}
    try { if ($excel) { [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) } } catch {}
    foreach ($k in $regPaths) {
        try {
            if ($null -eq $oldVals[$k]) { Remove-ItemProperty -Path $k -Name AccessVBOM -ErrorAction SilentlyContinue }
            else { Set-ItemProperty -Path $k -Name AccessVBOM -Value $oldVals[$k] -Type DWord }
        } catch {}
    }
}
