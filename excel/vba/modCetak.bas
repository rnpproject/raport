Attribute VB_Name = "modCetak"
Option Explicit

Private Const TARGET_TINGGI As Double = 710

Public Sub TerapkanTampilan()
    Dim wc As Worksheet, wn As Worksheet, lo As ListObject, i As Long, h As String
    Dim nab As Boolean, jd As Boolean, ls As Boolean, pr As Boolean, g7 As Boolean
    Dim sem2 As Boolean, sem1Total As Long
    Set wc = Wsh("CETAK"): Set wn = Wsh("NILAI")
    nab = Aktif("NAB"): jd = Aktif("JD"): ls = Aktif("LS"): pr = Aktif("Projek"): g7 = Aktif("G7")
    sem2 = (KodeSemester() = "2")
    sem1Total = 3 + IIf(ls, 1, 0) + IIf(pr, 1, 0) + IIf(g7, 1, 0) + 1
    BukaProteksi wc
    On Error Resume Next
    R("Cetak_P1").EntireRow.Hidden = sem2
    On Error GoTo 0
    R("Cetak_P2").EntireRow.Hidden = sem2
    R("Cetak_P3").EntireRow.Hidden = False
    R("Cetak_IntraHdr").EntireRow.Hidden = Not (nab Or jd)
    R("Cetak_T_NAB").EntireRow.Hidden = Not nab
    R("Cetak_GapNABJD").EntireRow.Hidden = Not (nab And jd)
    R("Cetak_T_JD").EntireRow.Hidden = Not jd
    R("Cetak_P4").EntireRow.Hidden = Not ls
    R("Cetak_P5").EntireRow.Hidden = Not pr
    R("Cetak_P6").EntireRow.Hidden = Not g7
    R("Cetak_P7").EntireRow.Hidden = False
    If Not sem2 Then IsiHalaman "Cetak_P2", "Cetak_F2"
    IsiHalaman "Cetak_P3", "Cetak_F3"
    If ls Then IsiHalaman "Cetak_P4", "Cetak_F4"
    If pr Then IsiHalaman "Cetak_P5", "Cetak_F5"
    If g7 Then IsiHalaman "Cetak_P6", "Cetak_F6"
    IsiHalaman "Cetak_P7", "Cetak_F7"
    If sem2 Then
        wc.PageSetup.FirstPageNumber = sem1Total + 1
        wc.PageSetup.RightFooter = "&8Halaman &P"
    Else
        wc.PageSetup.FirstPageNumber = 1
        wc.PageSetup.RightFooter = "&8Halaman &P"
    End If
    KunciSheet wc
    Set lo = wn.ListObjects("tblNilai")
    For i = 1 To lo.ListColumns.Count
        h = lo.ListColumns(i).Name
        If Left(h, 3) = "G7 " Then
            lo.ListColumns(i).Range.EntireColumn.Hidden = Not g7
        ElseIf Left(h, 6) = "Level " Or Left(h, 10) = "Deskripsi " Or Left(h, 8) = "Catatan " Then
            If InStr(h, "Nilai Agama") > 0 Or InStr(h, "Budi Pekerti") > 0 Or InStr(h, "Rasa Syukur") > 0 Then
                lo.ListColumns(i).Range.EntireColumn.Hidden = Not nab
            ElseIf InStr(h, "Identitas Diri") > 0 Or InStr(h, "Sosial Emosional") > 0 Or InStr(h, "Fisik Motorik") > 0 Then
                lo.ListColumns(i).Range.EntireColumn.Hidden = Not jd
            ElseIf InStr(h, "Literasi") > 0 Or InStr(h, "Matematika") > 0 Or InStr(h, "Sains") > 0 Or InStr(h, "Teknologi") > 0 Or InStr(h, "Rekayasa") > 0 Or InStr(h, "Seni") > 0 Then
                lo.ListColumns(i).Range.EntireColumn.Hidden = Not ls
            ElseIf InStr(h, "Keimanan") > 0 Or InStr(h, "Kewargaan") > 0 Or InStr(h, "Penalaran Kritis") > 0 Or InStr(h, "Kreativitas") > 0 Or InStr(h, "Kolaborasi") > 0 Or InStr(h, "Kemandirian") > 0 Or InStr(h, "Kesehatan") > 0 Or InStr(h, "Komunikasi") > 0 Then
                lo.ListColumns(i).Range.EntireColumn.Hidden = Not pr
            End If
        End If
    Next i
End Sub

Private Sub IsiHalaman(ByVal namaHal As String, ByVal namaIsi As String)
    Dim pg As Range, f As Range, pakai As Double, h As Double
    Set pg = R(namaHal): Set f = R(namaIsi)
    f.EntireRow.RowHeight = 2
    pakai = pg.Height
    h = TARGET_TINGGI - pakai + 2
    If h < 2 Then h = 2
    If h > 400 Then h = 400
    f.EntireRow.RowHeight = h
End Sub

Public Sub PerbaruiTampilan()
    On Error GoTo EH
    TerapkanTampilan
    MsgBox "Pengaturan tampilan sudah diterapkan ke sheet NILAI dan CETAK.", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    MsgBox "Tidak dapat menerapkan pengaturan: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

' ---------------- Logo ----------------
Public Sub PilihLogo()
    On Error GoTo EH
    Dim f As Variant
    f = Application.GetOpenFilename("Gambar (*.png;*.jpg;*.jpeg),*.png;*.jpg;*.jpeg", , "Pilih logo sekolah")
    If VarType(f) = vbBoolean Then Exit Sub
    PasangLogoDi "SEKOLAH", "Sk_LogoArea", CStr(f)
    PasangLogoDi "CETAK", "Cetak_LogoSampul", CStr(f)
    PasangLogoDi "CETAK", "Cetak_LogoKop", CStr(f)
    Exit Sub
EH:
    MsgBox "Logo tidak dapat dipasang: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Private Sub HapusShape(ByVal ws As Worksheet, ByVal nm As String)
    On Error Resume Next
    ws.Shapes(nm).Delete
End Sub

Private Sub PasangLogoDi(ByVal sh As String, ByVal nmRange As String, ByVal f As String)
    Dim ws As Worksheet, rg As Range, pic As Shape, rasio As Double, r1 As Double, r2 As Double
    Set ws = Wsh(sh)
    BukaProteksi ws
    HapusShape ws, "Logo_" & nmRange
    Set rg = R(nmRange)
    Set pic = ws.Shapes.AddPicture(f, msoFalse, msoTrue, rg.Left, rg.Top, -1, -1)
    pic.LockAspectRatio = msoTrue
    r1 = (rg.Width - 6) / pic.Width
    r2 = (rg.Height - 6) / pic.Height
    If r1 < r2 Then rasio = r1 Else rasio = r2
    pic.Width = pic.Width * rasio
    pic.Left = rg.Left + (rg.Width - pic.Width) / 2
    pic.Top = rg.Top + (rg.Height - pic.Height) / 2
    pic.Name = "Logo_" & nmRange
    pic.Placement = xlMove
    KunciSheet ws
End Sub

Public Sub HapusLogo()
    On Error Resume Next
    HapusShape Wsh("SEKOLAH"), "Logo_Sk_LogoArea"
    HapusShape Wsh("CETAK"), "Logo_Cetak_LogoSampul"
    HapusShape Wsh("CETAK"), "Logo_Cetak_LogoKop"
End Sub

' ---------------- PDF ----------------
Private Sub PilihKe(ByVal nama As String)
    BukaProteksi Wsh("CETAK")
    R("PilihMurid").Value = nama
    KunciSheet Wsh("CETAK")
    Application.Calculate
End Sub

Public Sub MuridSebelumnya()
    On Error GoTo EH
    Dim n As Long, cur As Long, nxt As Long
    n = JumlahMurid()
    If n = 0 Then MsgBox "Belum ada murid di sheet MURID.", vbInformation, "Aplikasi Raport PAUD": Exit Sub
    cur = CLng(R("Idx").Value)
    If cur <= 1 Then nxt = n Else nxt = cur - 1
    PilihKe NamaMurid(nxt)
    Exit Sub
EH:
    MsgBox "Tidak dapat mengganti murid: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub MuridBerikutnya()
    On Error GoTo EH
    Dim n As Long, cur As Long, nxt As Long
    n = JumlahMurid()
    If n = 0 Then MsgBox "Belum ada murid di sheet MURID.", vbInformation, "Aplikasi Raport PAUD": Exit Sub
    cur = CLng(R("Idx").Value)
    If cur < 1 Or cur >= n Then nxt = 1 Else nxt = cur + 1
    PilihKe NamaMurid(nxt)
    Exit Sub
EH:
    MsgBox "Tidak dapat mengganti murid: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Private Sub PdfSatu(ByVal folder As String, ByVal nama As String)
    Dim f As String
    f = folder & "\" & NamaFile(nama) & ".pdf"
    Wsh("CETAK").ExportAsFixedFormat Type:=xlTypePDF, Filename:=f, Quality:=xlQualityStandard, IncludeDocProperties:=False, IgnorePrintAreas:=False, OpenAfterPublish:=False
End Sub

Public Sub PratinjauPdf()
    On Error GoTo EH
    Dim f As String
    If Not MuridDipilih() Then Exit Sub
    Application.ScreenUpdating = False
    TerapkanTampilan
    f = Environ("TEMP") & "\Pratinjau_" & Bersih(CStr(R("PilihMurid").Value)) & "_" & Format(Now, "hhnnss") & ".pdf"
    Wsh("CETAK").ExportAsFixedFormat Type:=xlTypePDF, Filename:=f, Quality:=xlQualityStandard, IncludeDocProperties:=False, IgnorePrintAreas:=False, OpenAfterPublish:=True
    Application.ScreenUpdating = True
    Exit Sub
EH:
    Application.ScreenUpdating = True
    MsgBox "Tidak dapat membuka pratinjau PDF: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub PratinjauExcel()
    On Error GoTo EH
    If Not MuridDipilih() Then Exit Sub
    TerapkanTampilan
    Wsh("CETAK").PrintPreview EnableChanges:=False
    Exit Sub
EH:
    MsgBox "Tidak dapat membuka pratinjau cetak: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub UnduhPdfMurid()
    On Error GoTo EH
    Dim p As String
    If Not MuridDipilih() Then Exit Sub
    Application.ScreenUpdating = False
    TerapkanTampilan
    p = FolderRaport()
    PdfSatu p, CStr(R("PilihMurid").Value)
    Application.ScreenUpdating = True
    BukaFolder p
    MsgBox "PDF raport sudah dibuat di folder Raport.", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    Application.ScreenUpdating = True
    MsgBox "Tidak dapat membuat PDF: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub UnduhSemuaPerMurid()
    Dim asal As String, p As String, i As Long, n As Long
    On Error GoTo EH
    n = JumlahMurid()
    If n = 0 Then MsgBox "Belum ada murid di sheet MURID.", vbInformation, "Aplikasi Raport PAUD": Exit Sub
    asal = CStr(R("PilihMurid").Value)
    Application.ScreenUpdating = False
    TerapkanTampilan
    p = FolderRaport()
    For i = 1 To n
        Application.StatusBar = "Membuat PDF " & i & " dari " & n & " murid..."
        PilihKe NamaMurid(i)
        PdfSatu p, NamaMurid(i)
    Next i
    PilihKe asal
    Application.StatusBar = False
    Application.ScreenUpdating = True
    BukaFolder p
    MsgBox n & " file PDF sudah dibuat di folder Raport (satu file per murid).", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    Application.StatusBar = False
    Application.ScreenUpdating = True
    MsgBox "Proses berhenti: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub UnduhPdfSemua()
    Dim asal As String, p As String, i As Long, n As Long, wc As Worksheet
    Dim wbT As Workbook, wsK As Worksheet, f As String
    On Error GoTo EH
    n = JumlahMurid()
    If n = 0 Then MsgBox "Belum ada murid di sheet MURID.", vbInformation, "Aplikasi Raport PAUD": Exit Sub
    asal = CStr(R("PilihMurid").Value)
    Set wc = Wsh("CETAK")
    Application.ScreenUpdating = False
    Application.DisplayAlerts = False
    TerapkanTampilan
    p = FolderRaport()
    For i = 1 To n
        Application.StatusBar = "Menyiapkan " & i & " dari " & n & " murid..."
        PilihKe NamaMurid(i)
        If i = 1 Then
            wc.Copy
            Set wbT = ActiveWorkbook
            Set wsK = wbT.Worksheets(1)
        Else
            wc.Copy After:=wbT.Worksheets(wbT.Worksheets.Count)
            Set wsK = wbT.Worksheets(wbT.Worksheets.Count)
        End If
        KonversiNilai wsK
    Next i
    HapusNamaBuku wbT
    f = p & "\Raport_Semua_Murid_Sem" & KodeSemester() & "_" & Replace(CStr(R("Sk_TA").Value), "/", "-") & ".pdf"
    Application.StatusBar = "Menyimpan PDF gabungan..."
    wbT.ExportAsFixedFormat Type:=xlTypePDF, Filename:=f, Quality:=xlQualityStandard, IncludeDocProperties:=False, IgnorePrintAreas:=False, OpenAfterPublish:=False
    wbT.Close SaveChanges:=False
    ThisWorkbook.Activate
    PilihKe asal
    Application.DisplayAlerts = True
    Application.StatusBar = False
    Application.ScreenUpdating = True
    BukaFolder p
    MsgBox "PDF gabungan " & n & " murid sudah dibuat di folder Raport.", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    Dim pesan As String
    pesan = Err.Description
    On Error Resume Next
    If Not wbT Is Nothing Then wbT.Close SaveChanges:=False
    ThisWorkbook.Activate
    PilihKe asal
    Application.DisplayAlerts = True
    Application.StatusBar = False
    Application.ScreenUpdating = True
    MsgBox "Proses berhenti: " & pesan, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Private Sub KonversiNilai(ByVal w As Worksheet)
    Dim i As Long, ur As Range
    w.Unprotect
    For i = w.Shapes.Count To 1 Step -1
        If Left(w.Shapes(i).Name, 4) = "Btn_" Then w.Shapes(i).Delete
    Next i
    Set ur = w.UsedRange
    ur.Copy
    ur.PasteSpecial xlPasteValues
    Application.CutCopyMode = False
    w.Range("A1").Select
End Sub

Private Sub HapusNamaBuku(ByVal wb As Workbook)
    Dim i As Long
    On Error Resume Next
    For i = wb.Names.Count To 1 Step -1
        If InStr(wb.Names(i).Name, "!") = 0 Then wb.Names(i).Delete
    Next i
End Sub
