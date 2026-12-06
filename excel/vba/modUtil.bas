Attribute VB_Name = "modUtil"
Option Explicit

Public Function Wsh(ByVal n As String) As Worksheet
    Set Wsh = ThisWorkbook.Worksheets(n)
End Function

Public Function R(ByVal n As String) As Range
    Set R = ThisWorkbook.Names(n).RefersToRange
End Function

Public Function O(ByVal n As String) As String
    On Error Resume Next
    O = CStr(ThisWorkbook.Names("o_" & n).RefersToRange.Value)
    If Err.Number <> 0 Then O = ""
End Function

Public Function Aktif(ByVal k As String) As Boolean
    Aktif = (R("Sk_Tampil" & k).Value = "Ya")
End Function

Public Sub BukaProteksi(ByVal ws As Worksheet)
    On Error Resume Next
    ws.Unprotect
End Sub

Public Sub KunciSheet(ByVal ws As Worksheet)
    On Error Resume Next
    ws.Protect DrawingObjects:=False, Contents:=True, Scenarios:=True
End Sub

Public Function Bersih(ByVal s As String) As String
    Dim bad As Variant, i As Long
    bad = Array("\", "/", ":", "*", "?", """", "<", ">", "|")
    For i = LBound(bad) To UBound(bad)
        s = Replace(s, bad(i), "")
    Next i
    s = Trim(s)
    s = Replace(s, " ", "_")
    Bersih = s
End Function

Public Function KodeSemester() As String
    Dim s As String
    s = UCase(Trim(CStr(R("Sk_Sem").Value)))
    If Left(s, 2) = "II" Or Left(s, 1) = "2" Or InStr(s, "GENAP") > 0 Then
        KodeSemester = "2"
    Else
        KodeSemester = "1"
    End If
End Function

Public Function NamaFile(ByVal nama As String) As String
    NamaFile = "Raport_" & Bersih(nama) & "_Sem" & KodeSemester() & "_" & Replace(CStr(R("Sk_TA").Value), "/", "-")
End Function

Public Function FolderRaport() As String
    Dim p As String
    p = ThisWorkbook.Path
    If p = "" Then
        Err.Raise vbObjectError + 1, , "Simpan dulu file ini ke komputer, lalu coba lagi."
    End If
    p = p & "\Raport"
    If Dir(p, vbDirectory) = "" Then MkDir p
    FolderRaport = p
End Function

Public Sub BukaFolder(ByVal p As String)
    On Error Resume Next
    Shell "explorer.exe """ & p & """", vbNormalFocus
End Sub

Public Function JumlahMurid() As Long
    JumlahMurid = Application.WorksheetFunction.CountA(R("M_Nama"))
End Function

Public Function NamaMurid(ByVal i As Long) As String
    NamaMurid = CStr(R("M_Nama").Cells(i, 1).Value)
End Function

Public Function MuridDipilih() As Boolean
    MuridDipilih = False
    If CStr(R("PilihMurid").Value) = "" Then
        MsgBox "Pilih nama murid dulu pada kotak kuning di sheet CETAK.", vbInformation, "Aplikasi Raport PAUD"
        Exit Function
    End If
    If R("Idx").Value = 0 Then
        MsgBox "Nama murid tidak ditemukan di sheet MURID. Pilih lagi dari daftar.", vbInformation, "Aplikasi Raport PAUD"
        Exit Function
    End If
    MuridDipilih = True
End Function

Public Sub SinkronNilai()
    Dim lm As ListObject, ln As ListObject, n As Long
    Set lm = Wsh("MURID").ListObjects("tblMurid")
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    n = lm.ListRows.Count
    Do While ln.ListRows.Count < n
        ln.ListRows.Add
        ln.ListRows(ln.ListRows.Count).Range.RowHeight = 48
    Loop
    Do While ln.ListRows.Count > n And ln.ListRows.Count > 1
        ln.ListRows(ln.ListRows.Count).Delete
    Loop
End Sub

Public Sub PerbaruiDaftarMurid()
    On Error GoTo EH
    SinkronNilai
    MsgBox "Daftar murid di sheet NILAI sudah sama dengan sheet MURID (" & Wsh("MURID").ListObjects("tblMurid").ListRows.Count & " baris).", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    MsgBox "Tidak dapat memperbarui daftar murid: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub TambahMurid()
    On Error GoTo EH
    Dim lm As ListObject
    Set lm = Wsh("MURID").ListObjects("tblMurid")
    lm.ListRows.Add
    lm.ListRows(lm.ListRows.Count).Range.RowHeight = 20
    SinkronNilai
    Wsh("MURID").Activate
    lm.ListRows(lm.ListRows.Count).Range.Cells(1, 2).Select
    Exit Sub
EH:
    MsgBox "Tidak dapat menambah murid: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub HapusMurid()
    On Error GoTo EH
    Dim lm As ListObject, ln As ListObject, idx As Long, nama As String
    Set lm = Wsh("MURID").ListObjects("tblMurid")
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    If ActiveSheet.Name <> "MURID" Then
        MsgBox "Buka sheet MURID, klik satu sel pada baris murid yang akan dihapus, lalu klik tombol ini.", vbInformation, "Aplikasi Raport PAUD"
        Exit Sub
    End If
    If Intersect(ActiveCell, lm.DataBodyRange) Is Nothing Then
        MsgBox "Klik dulu satu sel pada baris murid yang akan dihapus.", vbInformation, "Aplikasi Raport PAUD"
        Exit Sub
    End If
    idx = ActiveCell.Row - lm.DataBodyRange.Row + 1
    nama = CStr(lm.DataBodyRange.Cells(idx, 2).Value)
    If MsgBox("Hapus murid """ & nama & """ beserta nilainya? Tindakan ini tidak dapat dibatalkan.", vbYesNo + vbExclamation + vbDefaultButton2, "Hapus murid") <> vbYes Then Exit Sub
    SinkronNilai
    If lm.ListRows.Count = 1 Then
        lm.DataBodyRange.Columns(2).Resize(1, lm.ListColumns.Count - 1).ClearContents
        Dim c As Long
        For c = 1 To ln.ListColumns.Count
            If Not ln.DataBodyRange.Cells(1, c).HasFormula Then ln.DataBodyRange.Cells(1, c).ClearContents
        Next c
    Else
        ln.ListRows(idx).Delete
        lm.ListRows(idx).Delete
    End If
    Exit Sub
EH:
    MsgBox "Tidak dapat menghapus murid: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub Bersihkan()
    On Error GoTo EH
    Dim lm As ListObject, ln As ListObject, c As Long
    If MsgBox("Semua data MURID dan NILAI akan dikosongkan, sedangkan data SEKOLAH tetap. Sudah menyimpan salinan file ini?", vbYesNo + vbExclamation + vbDefaultButton2, "Bersihkan data") <> vbYes Then Exit Sub
    If MsgBox("Yakin? Tindakan ini tidak dapat dibatalkan.", vbYesNo + vbCritical + vbDefaultButton2, "Bersihkan data") <> vbYes Then Exit Sub
    Set lm = Wsh("MURID").ListObjects("tblMurid")
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    Do While lm.ListRows.Count > 1
        lm.ListRows(lm.ListRows.Count).Delete
    Loop
    For c = 1 To lm.ListColumns.Count
        If Not lm.DataBodyRange.Cells(1, c).HasFormula Then lm.DataBodyRange.Cells(1, c).ClearContents
    Next c
    Do While ln.ListRows.Count > 1
        ln.ListRows(ln.ListRows.Count).Delete
    Loop
    For c = 1 To ln.ListColumns.Count
        If Not ln.DataBodyRange.Cells(1, c).HasFormula Then ln.DataBodyRange.Cells(1, c).ClearContents
    Next c
    BukaProteksi Wsh("CETAK")
    R("PilihMurid").Value = ""
    KunciSheet Wsh("CETAK")
    MsgBox "Data murid dan nilai sudah dikosongkan.", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    MsgBox "Tidak dapat membersihkan data: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub SalinLevel()
    On Error GoTo EH
    Dim ln As ListObject, r As Long, c1 As Long, c2 As Long, c As Long, h As String
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    If ActiveSheet.Name <> "NILAI" Or Intersect(ActiveCell, ln.DataBodyRange) Is Nothing Then
        MsgBox "Buka sheet NILAI dan klik satu sel pada baris murid yang akan diisi.", vbInformation, "Aplikasi Raport PAUD"
        Exit Sub
    End If
    r = ActiveCell.Row - ln.DataBodyRange.Row + 1
    If r < 2 Then
        MsgBox "Pilih baris kedua atau seterusnya, karena level disalin dari baris di atasnya.", vbInformation, "Aplikasi Raport PAUD"
        Exit Sub
    End If
    For c = 1 To ln.ListColumns.Count
        h = ln.ListColumns(c).Name
        If Left(h, 6) = "Level " Or Left(h, 3) = "G7 " Then
            ln.DataBodyRange.Cells(r, c).Value = ln.DataBodyRange.Cells(r - 1, c).Value
        End If
    Next c
    Exit Sub
EH:
    MsgBox "Tidak dapat menyalin level: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub TerapkanSemua()
    On Error GoTo EH
    Dim ln As ListObject, r As Long, i As Long, c As Long, h As String
    Set ln = Wsh("NILAI").ListObjects("tblNilai")
    If ActiveSheet.Name <> "NILAI" Or Intersect(ActiveCell, ln.DataBodyRange) Is Nothing Then
        MsgBox "Buka sheet NILAI dan klik satu sel pada baris murid yang levelnya akan ditiru semua murid.", vbInformation, "Aplikasi Raport PAUD"
        Exit Sub
    End If
    r = ActiveCell.Row - ln.DataBodyRange.Row + 1
    If MsgBox("Level murid pada baris ini akan disalin ke SEMUA murid (level lama tertimpa). Lanjutkan?", vbYesNo + vbQuestion + vbDefaultButton2, "Terapkan level ke semua murid") <> vbYes Then Exit Sub
    For c = 1 To ln.ListColumns.Count
        h = ln.ListColumns(c).Name
        If Left(h, 6) = "Level " Or Left(h, 3) = "G7 " Then
            For i = 1 To ln.ListRows.Count
                If i <> r Then ln.DataBodyRange.Cells(i, c).Value = ln.DataBodyRange.Cells(r, c).Value
            Next i
        End If
    Next c
    Exit Sub
EH:
    MsgBox "Tidak dapat menerapkan level: " & Err.Description, vbExclamation, "Aplikasi Raport PAUD"
End Sub
