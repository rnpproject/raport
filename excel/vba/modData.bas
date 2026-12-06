Attribute VB_Name = "modData"
Option Explicit

' ---------------- Periksa ----------------
Public Sub PeriksaData()
    On Error GoTo EH
    Dim ln As ListObject, n As Long, i As Long, j As Long, c As Long
    Dim msg As String, jml As Long, nama As String, d As String, pj As String, h As String
    Dim y1 As Long, tg As Variant, nmx As String
    SinkronNilai
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    n = ln.ListRows.Count
    If JumlahMurid() <> n Then msg = msg & "- Jumlah murid di MURID dan NILAI berbeda. Klik Perbarui daftar murid." & vbCrLf: jml = jml + 1
    For i = 1 To n
        nama = CStr(ln.DataBodyRange.Cells(i, 2).Value)
        If nama <> "" Then
            If CStr(ln.DataBodyRange.Cells(i, ln.ListColumns("Status").Index).Value) <> "Lengkap" Then
                msg = msg & "- " & nama & ": belum dinilai penuh (berat/tinggi badan atau level masih kosong)." & vbCrLf: jml = jml + 1
            End If
            For c = 1 To ln.ListColumns.Count
                h = ln.ListColumns(c).Name
                If Left(h, 10) = "Deskripsi " Then
                    If Not ln.ListColumns(c).Range.EntireColumn.Hidden Then
                        d = CStr(ln.DataBodyRange.Cells(i, c).Value)
                        If InStr(d, "(tulis") > 0 Or InStr(d, "{") > 0 Then msg = msg & "- " & nama & " (" & h & "): masih ada tulisan placeholder." & vbCrLf: jml = jml + 1
                        If Len(d) > 450 Then msg = msg & "- " & nama & " (" & h & "): terlalu panjang (" & Len(d) & " karakter, maksimal 450)." & vbCrLf: jml = jml + 1
                        For j = 1 To n
                            If j <> i Then
                                pj = CStr(ln.DataBodyRange.Cells(j, 3).Value)
                                If Len(pj) >= 3 And pj <> CStr(ln.DataBodyRange.Cells(i, 3).Value) Then
                                    If InStr(1, " " & d & " ", " " & pj & " ", vbTextCompare) > 0 Or InStr(1, d, " " & pj & ",", vbTextCompare) > 0 Or InStr(1, d, " " & pj & ".", vbTextCompare) > 0 Then
                                        msg = msg & "- " & nama & " (" & h & "): ada nama anak lain (" & pj & ")." & vbCrLf: jml = jml + 1
                                    End If
                                End If
                            End If
                        Next j
                    End If
                End If
            Next c
            If Application.WorksheetFunction.CountIf(R("M_Nama"), nama) > 1 Then msg = msg & "- Nama ganda di sheet MURID: " & nama & " (beri pembeda, mis. tambah nama belakang)." & vbCrLf: jml = jml + 1
        End If
        If jml > 25 Then Exit For
    Next i
    If CStr(R("Sk_Nama").Value) = "" Then msg = msg & "- Nama sekolah di sheet SEKOLAH belum diisi." & vbCrLf: jml = jml + 1
    If Aktif("Projek") And CStr(R("Sk_Projek").Value) = "" Then msg = msg & "- Nama kegiatan kokurikuler di sheet SEKOLAH belum diisi." & vbCrLf: jml = jml + 1
    tg = R("Sk_TglVal").Value
    If IsNumeric(tg) And Not IsEmpty(tg) Then tg = CDate(tg)
    If IsDate(tg) And Len(CStr(R("Sk_TA").Value)) >= 4 Then
        y1 = Val(Left(CStr(R("Sk_TA").Value), 4))
        If CDate(tg) < DateSerial(y1, 7, 1) Or CDate(tg) > DateSerial(y1 + 1, 8, 31) Then
            msg = msg & "- Tanggal raport (" & Format(CDate(tg), "dd/mm/yyyy") & ") berada di luar tahun pelajaran " & CStr(R("Sk_TA").Value) & "." & vbCrLf: jml = jml + 1
        End If
    ElseIf Not IsDate(tg) Then
        msg = msg & "- Tanggal penulisan raport belum diisi." & vbCrLf: jml = jml + 1
    End If
    If jml = 0 Then
        MsgBox "Semua data sudah baik. Raport siap diunduh.", vbInformation, "Hasil pemeriksaan"
    Else
        MsgBox "Ditemukan " & jml & " hal yang perlu diperiksa:" & vbCrLf & vbCrLf & msg, vbExclamation, "Hasil pemeriksaan"
    End If
    Exit Sub
EH:
    MsgBox "Pemeriksaan berhenti: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

' ---------------- Impor ----------------
Private Function CariSheet(ByVal wb As Workbook, ByVal n As String) As Worksheet
    Dim ws As Worksheet
    For Each ws In wb.Worksheets
        If UCase(ws.Name) = UCase(n) Then Set CariSheet = ws: Exit Function
    Next ws
End Function

Private Function KolomHeader(ByVal ws As Worksheet, ByVal baris As Long, ByVal teks As String) As Long
    Dim c As Long, t As String
    For c = 1 To 60
        t = UCase(Trim(Replace(CStr(ws.Cells(baris, c).Value), vbLf, " ")))
        If t = UCase(teks) Then KolomHeader = c: Exit Function
    Next c
    KolomHeader = 0
End Function

Private Function BulanKe(ByVal s As String) As Long
    Dim b As Variant, i As Long
    b = Array("januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september", "oktober", "november", "desember")
    s = LCase(Trim(s))
    For i = 0 To 11
        If s = b(i) Or (Len(s) >= 3 And Left(b(i), 3) = Left(s, 3) And Len(s) <= 4) Then BulanKe = i + 1: Exit Function
    Next i
    BulanKe = 0
End Function

Private Sub PisahTTL(ByVal s As String, ByRef tempat As String, ByRef tgl As Variant)
    Dim p As Long, sisa As String, a() As String, m As Long
    tempat = Trim(s): tgl = Empty
    p = InStrRev(s, ",")
    If p = 0 Then Exit Sub
    tempat = Trim(Left(s, p - 1))
    sisa = Trim(Mid(s, p + 1))
    a = Split(sisa, " ")
    If UBound(a) = 2 Then
        m = BulanKe(a(1))
        If m > 0 And IsNumeric(a(0)) And IsNumeric(a(2)) Then
            tgl = DateSerial(CLng(a(2)), m, CLng(a(0)))
            Exit Sub
        End If
    End If
    tempat = Trim(s)
End Sub

Private Function NormalId(ByVal s As String) As String
    NormalId = UCase(Replace(Replace(Replace(Trim(s), " ", ""), "-", ""), ".", ""))
End Function

Private Function CariBarisNikNisn(ByVal lm As ListObject, ByVal nik As String, ByVal nisn As String) As Long
    Dim i As Long, kNik As String, kNisn As String, cNik As String, cNisn As String
    kNik = NormalId(nik): kNisn = NormalId(nisn)
    If kNik = "" And kNisn = "" Then CariBarisNikNisn = 0: Exit Function
    For i = 1 To lm.ListRows.Count
        cNisn = NormalId(CStr(lm.DataBodyRange.Cells(i, 4).Value))
        cNik = NormalId(CStr(lm.DataBodyRange.Cells(i, 5).Value))
        If (kNik <> "" And cNik <> "" And kNik = cNik) Or (kNisn <> "" And cNisn <> "" And kNisn = cNisn) Then
            CariBarisNikNisn = i
            Exit Function
        End If
    Next i
    CariBarisNikNisn = 0
End Function

Private Function BarisMuridBaru() As Long
    Dim lm As ListObject
    Set lm = Wsh("MURID").ListObjects("tblMurid")
    If lm.ListRows.Count = 1 And CStr(lm.DataBodyRange.Cells(1, 2).Value) = "" Then
        BarisMuridBaru = 1
    Else
        lm.ListRows.Add
        lm.ListRows(lm.ListRows.Count).Range.RowHeight = 20
        BarisMuridBaru = lm.ListRows.Count
    End If
End Function

Private Function ProperJK(ByVal s As String) As String
    s = LCase(Trim(s))
    If Left(s, 1) = "p" Then ProperJK = "Perempuan" Else If Left(s, 1) = "l" Then ProperJK = "Laki-laki" Else ProperJK = ""
End Function

Public Sub ImporDariFileLama()
    On Error GoTo EH
    Dim f As Variant, wbS As Workbook, hasil As String
    f = Application.GetOpenFilename("File Excel (*.xlsx;*.xlsm;*.xls),*.xlsx;*.xlsm;*.xls", , "Pilih file raport lama atau versi sebelumnya")
    If VarType(f) = vbBoolean Then Exit Sub
    If MsgBox("Data murid dari file yang dipilih akan DITAMBAHKAN ke sheet MURID dan NILAI. Lanjutkan?", vbYesNo + vbQuestion, "Impor dari file lama") <> vbYes Then Exit Sub
    Application.ScreenUpdating = False
    Set wbS = Workbooks.Open(CStr(f), ReadOnly:=True, UpdateLinks:=0)
    If Not CariSheet(wbS, "DATA ANAK") Is Nothing Then
        hasil = ImporTemplateLama(wbS)
    ElseIf Not CariSheet(wbS, "MURID") Is Nothing And Not CariSheet(wbS, "NILAI") Is Nothing Then
        hasil = ImporVersiBaru(wbS)
    Else
        hasil = "File ini tidak dikenali (tidak ada sheet DATA ANAK atau MURID dan NILAI)."
    End If
    wbS.Close SaveChanges:=False
    ThisWorkbook.Activate
    Application.ScreenUpdating = True
    MsgBox hasil, vbInformation, "Impor dari file lama"
    Exit Sub
EH:
    Dim pesan As String
    pesan = Err.Description
    On Error Resume Next
    If Not wbS Is Nothing Then wbS.Close SaveChanges:=False
    Application.ScreenUpdating = True
    MsgBox "Impor berhenti: " & pesan, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Private Function ImporTemplateLama(ByVal wbS As Workbook) As String
    Dim ws As Worksheet, wr As Worksheet, hb As Long, r As Long, n As Long
    Dim cNama As Long, cPang As Long, cNISN As Long, cNIK As Long, cBB As Long, cTB As Long, cJK As Long, cTTL As Long, cAgama As Long, cAnak As Long
    Dim cAyah As Long, cIbu As Long, cHP As Long, cKA As Long, cKI As Long, cAlm As Long, cPos As Long, cKec As Long, cKab As Long, cProv As Long
    Dim lm As ListObject, ln As ListObject, b As Long, tempat As String, tgl As Variant
    Dim bNilai As Long, rr As Long
    Set ws = CariSheet(wbS, "DATA ANAK")
    Set wr = CariSheet(wbS, "DATA RAPOR")
    hb = 6
    cNama = KolomHeader(ws, hb, "NAMA LENGKAP")
    If cNama = 0 Then ImporTemplateLama = "Kolom NAMA LENGKAP tidak ditemukan pada baris 6 sheet DATA ANAK.": Exit Function
    cPang = KolomHeader(ws, hb, "NAMA PANGGILAN"): cNISN = KolomHeader(ws, hb, "NISN / NIS"): cNIK = KolomHeader(ws, hb, "NIK")
    cBB = KolomHeader(ws, hb, "BB (KG)"): cTB = KolomHeader(ws, hb, "TB (CM)")
    cJK = KolomHeader(ws, hb, "JENIS KELAMIN"): cTTL = KolomHeader(ws, hb, "TTL"): cAgama = KolomHeader(ws, hb, "AGAMA")
    cAnak = KolomHeader(ws, hb, "ANAK KE"): cAyah = KolomHeader(ws, hb, "NAMA AYAH"): cIbu = KolomHeader(ws, hb, "NAMA IBU")
    cHP = KolomHeader(ws, hb, "HP ORTU"): cKA = KolomHeader(ws, hb, "PEKERJAAN AYAH"): cKI = KolomHeader(ws, hb, "PEKERJAAN IBU")
    cAlm = KolomHeader(ws, hb, "ALAMAT JALAN/DESA"): cPos = KolomHeader(ws, hb, "KODE POS"): cKec = KolomHeader(ws, hb, "KECAMATAN")
    cKab = KolomHeader(ws, hb, "KAB/KOTA"): cProv = KolomHeader(ws, hb, "PROVINSI")
    Set lm = Wsh("MURID").ListObjects("tblMurid")
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    For r = hb + 1 To hb + 300
        If Trim(CStr(ws.Cells(r, cNama).Value)) <> "" Then
            b = BarisMuridBaru()
            With lm.DataBodyRange
                .Cells(b, 2).Value = Trim(CStr(ws.Cells(r, cNama).Value))
                If cPang > 0 Then .Cells(b, 3).Value = ws.Cells(r, cPang).Value
                If cNISN > 0 Then .Cells(b, 4).NumberFormat = "@": .Cells(b, 4).Value = CStr(ws.Cells(r, cNISN).Value)
                If cNIK > 0 Then .Cells(b, 5).NumberFormat = "@": .Cells(b, 5).Value = CStr(ws.Cells(r, cNIK).Value)
                If cJK > 0 Then .Cells(b, 6).Value = ProperJK(CStr(ws.Cells(r, cJK).Value))
                If cTTL > 0 Then
                    PisahTTL CStr(ws.Cells(r, cTTL).Value), tempat, tgl
                    .Cells(b, 7).Value = tempat
                    If Not IsEmpty(tgl) Then .Cells(b, 8).Value = tgl
                End If
                If cAgama > 0 Then .Cells(b, 9).Value = ws.Cells(r, cAgama).Value
                If cAnak > 0 Then .Cells(b, 10).Value = ws.Cells(r, cAnak).Value
                If cAyah > 0 Then .Cells(b, 11).Value = ws.Cells(r, cAyah).Value
                If cIbu > 0 Then .Cells(b, 12).Value = ws.Cells(r, cIbu).Value
                If cKA > 0 Then .Cells(b, 13).Value = ws.Cells(r, cKA).Value
                If cKI > 0 Then .Cells(b, 14).Value = ws.Cells(r, cKI).Value
                If cHP > 0 Then .Cells(b, 15).NumberFormat = "@": .Cells(b, 15).Value = CStr(ws.Cells(r, cHP).Value)
                If cAlm > 0 Then .Cells(b, 16).Value = ws.Cells(r, cAlm).Value
                If cPos > 0 Then .Cells(b, 17).NumberFormat = "@": .Cells(b, 17).Value = CStr(ws.Cells(r, cPos).Value)
                If cKec > 0 Then .Cells(b, 18).Value = ws.Cells(r, cKec).Value
                If cKab > 0 Then .Cells(b, 19).Value = ws.Cells(r, cKab).Value
                If cProv > 0 Then .Cells(b, 20).Value = ws.Cells(r, cProv).Value
            End With
            SinkronNilai
            If cBB > 0 Then ln.DataBodyRange.Cells(b, ln.ListColumns("BB kg").Index).Value = ws.Cells(r, cBB).Value
            If cTB > 0 Then ln.DataBodyRange.Cells(b, ln.ListColumns("TB cm").Index).Value = ws.Cells(r, cTB).Value
            If Not wr Is Nothing Then
                rr = r + 5
                If Trim(CStr(wr.Cells(rr, 3).Value)) <> "" Then
                    If IsNumeric(wr.Cells(rr, 7).Value) Then ln.DataBodyRange.Cells(b, ln.ListColumns("Sakit").Index).Value = wr.Cells(rr, 7).Value
                    If IsNumeric(wr.Cells(rr, 8).Value) Then ln.DataBodyRange.Cells(b, ln.ListColumns("Izin").Index).Value = wr.Cells(rr, 8).Value
                    If IsNumeric(wr.Cells(rr, 9).Value) Then ln.DataBodyRange.Cells(b, ln.ListColumns("Tanpa Ket").Index).Value = wr.Cells(rr, 9).Value
                    If CStr(wr.Cells(rr, 14).Value) <> "" Then ln.DataBodyRange.Cells(b, ln.ListColumns("Refleksi Orang Tua").Index).Value = wr.Cells(rr, 14).Value
                End If
            End If
            n = n + 1
        End If
    Next r
    ImporTemplateLama = n & " murid berhasil diimpor dari template lama (data diri, berat dan tinggi badan, kehadiran, refleksi)." & vbCrLf & "Level capaian tidak ikut diimpor; silakan pilih level di sheet NILAI."
End Function

Private Function ImporVersiBaru(ByVal wbS As Workbook) As String
    Dim lmS As ListObject, lnS As ListObject, lm As ListObject, ln As ListObject
    Dim i As Long, c As Long, b As Long, nBaru As Long, nUpd As Long, h As String, cs As Long
    Dim sNik As String, sNisn As String, isUpdate As Boolean, v As Variant
    On Error Resume Next
    Set lmS = CariSheet(wbS, "MURID").ListObjects("tblMurid")
    Set lnS = CariSheet(wbS, "NILAI").ListObjects("tblNilai")
    On Error GoTo 0
    If lmS Is Nothing Or lnS Is Nothing Then ImporVersiBaru = "Tabel MURID atau NILAI pada file itu tidak ditemukan.": Exit Function
    Set lm = Wsh("MURID").ListObjects("tblMurid")
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    For i = 1 To lmS.ListRows.Count
        If Trim(CStr(lmS.DataBodyRange.Cells(i, 2).Value)) <> "" Then
            sNisn = CStr(lmS.DataBodyRange.Cells(i, 4).Value)
            sNik = CStr(lmS.DataBodyRange.Cells(i, 5).Value)
            b = CariBarisNikNisn(lm, sNik, sNisn)
            isUpdate = (b > 0)
            If Not isUpdate Then b = BarisMuridBaru()
            For c = 2 To lm.ListColumns.Count
                On Error Resume Next
                cs = 0
                cs = lmS.ListColumns(lm.ListColumns(c).Name).Index
                If cs = 0 And lm.ListColumns(c).Name = "Alamat" Then cs = lmS.ListColumns("Alamat (jalan / desa)").Index
                On Error GoTo 0
                If cs > 0 Then
                    v = lmS.DataBodyRange.Cells(i, cs).Value
                    If Not isUpdate Or Trim(CStr(v)) <> "" Then
                        lm.DataBodyRange.Cells(b, c).Value = v
                    End If
                End If
            Next c
            SinkronNilai
            For c = 1 To ln.ListColumns.Count
                h = ln.ListColumns(c).Name
                If Not ln.DataBodyRange.Cells(b, c).HasFormula Then
                    On Error Resume Next
                    cs = 0
                    cs = lnS.ListColumns(h).Index
                    On Error GoTo 0
                    If cs > 0 Then
                        v = lnS.DataBodyRange.Cells(i, cs).Value
                        If Not isUpdate Or Trim(CStr(v)) <> "" Then
                            ln.DataBodyRange.Cells(b, c).Value = v
                        End If
                    End If
                End If
            Next c
            If isUpdate Then nUpd = nUpd + 1 Else nBaru = nBaru + 1
        End If
    Next i
    ImporVersiBaru = nBaru & " murid baru ditambahkan, " & nUpd & " murid diperbarui (NIK/NISN cocok)."
End Function

' ---------------- Bank ----------------
Public Sub KembalikanBank()
    On Error GoTo EH
    Dim lo As ListObject, ws As Worksheet, i As Long, n As Long
    If MsgBox("Semua kalimat di sheet BANK akan dikembalikan ke kalimat bawaan. Perubahan Anda akan hilang. Lanjutkan?", vbYesNo + vbExclamation + vbDefaultButton2, "Kembalikan ke bawaan") <> vbYes Then Exit Sub
    Set ws = Wsh("BANK")
    Set lo = ws.ListObjects("tblBank")
    modBankData.MuatBawaan
    n = modBankData.gN
    Application.ScreenUpdating = False
    Do While lo.ListRows.Count > n
        lo.ListRows(lo.ListRows.Count).Delete
    Loop
    Do While lo.ListRows.Count < n
        lo.ListRows.Add
    Loop
    For i = 1 To n
        lo.DataBodyRange.Cells(i, 1).Value = modBankData.gB(i, 1)
        lo.DataBodyRange.Cells(i, 2).Value = modBankData.gB(i, 2)
        lo.DataBodyRange.Cells(i, 3).Value = modBankData.gB(i, 3)
        lo.DataBodyRange.Cells(i, 4).Value = modBankData.gB(i, 4)
        lo.ListRows(i).Range.RowHeight = 42
    Next i
    Application.ScreenUpdating = True
    MsgBox "Bank kalimat sudah dikembalikan ke bawaan (" & n & " kalimat).", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    Application.ScreenUpdating = True
    MsgBox "Tidak dapat mengembalikan bank: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub
