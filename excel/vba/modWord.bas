Attribute VB_Name = "modWord"
Option Explicit

Private Const FN As String = "Arial"
Private wd As Object

Private Function MM(ByVal x As Double) As Double
    MM = wd.MillimetersToPoints(x)
End Function

Private Sub P(ByVal doc As Object, ByVal txt As String, ByVal sz As Double, ByVal bld As Boolean, ByVal al As Long, _
              Optional ByVal sa As Double = 0, Optional ByVal sb As Double = 0, Optional ByVal bb As Boolean = False, _
              Optional ByVal pbb As Boolean = False, Optional ByVal ital As Boolean = False)
    Dim pr As Object
    Set pr = doc.Paragraphs(doc.Paragraphs.Count)
    pr.Range.Text = txt
    Set pr = doc.Paragraphs(doc.Paragraphs.Count)
    pr.Range.Font.Name = FN
    pr.Range.Font.Size = sz
    pr.Range.Font.Bold = bld
    pr.Range.Font.Italic = ital
    pr.Alignment = al
    pr.SpaceAfter = sa
    pr.SpaceBefore = sb
    pr.PageBreakBefore = pbb
    pr.LeftIndent = 0
    pr.FirstLineIndent = 0
    If bb Then pr.Borders(-3).LineStyle = 1 Else pr.Borders(-3).LineStyle = 0
    doc.Content.InsertParagraphAfter
End Sub

Private Function Tb(ByVal doc As Object, ByVal nr As Long, ByVal nc As Long) As Object
    Dim t As Object
    Set t = doc.Tables.Add(doc.Paragraphs(doc.Paragraphs.Count).Range, nr, nc)
    t.AllowAutoFit = False
    t.Borders.Enable = False
    t.Range.Font.Name = FN
    t.Range.Font.Size = 10.5
    t.Range.Font.Bold = False
    t.Range.ParagraphFormat.SpaceAfter = 0
    t.Range.ParagraphFormat.SpaceBefore = 0
    t.Range.ParagraphFormat.Alignment = 0
    t.Rows.Alignment = 0
    Set Tb = t
End Function

Private Sub Sel(ByVal t As Object, ByVal r As Long, ByVal c As Long, ByVal txt As String, _
                Optional ByVal bld As Boolean = False, Optional ByVal al As Long = 0, Optional ByVal sz As Double = 10.5)
    With t.Cell(r, c)
        .Range.Text = txt
        .Range.Font.Bold = bld
        .Range.Font.Size = sz
        .Range.ParagraphFormat.Alignment = al
        .VerticalAlignment = 1
    End With
End Sub

Private Sub Kotak(ByVal c As Object)
    Dim i As Long
    For i = -4 To -1
        c.Borders(i).LineStyle = 1
        c.Borders(i).LineWidth = 4
    Next i
End Sub

Private Sub Abu(ByVal c As Object)
    c.Shading.BackgroundPatternColor = RGB(237, 237, 237)
End Sub

Private Sub Ruang(ByVal doc As Object, ByVal tinggi As Double)
    P doc, "", 1, False, 0, tinggi
End Sub

Private Function EksporLogo() As String
    Dim ws As Worksheet, shp As Shape, co As ChartObject, f As String
    On Error GoTo EH
    Set ws = Wsh("SEKOLAH")
    Set shp = ws.Shapes("Logo_Sk_LogoArea")
    f = Environ("TEMP") & "\logo_raport_paud.png"
    If Dir(f) <> "" Then Kill f
    BukaProteksi ws
    shp.Copy
    Set co = ws.ChartObjects.Add(0, 0, shp.Width, shp.Height)
    co.Chart.Paste
    co.Chart.Export f, "PNG"
    co.Delete
    KunciSheet ws
    EksporLogo = f
    Exit Function
EH:
    On Error Resume Next
    KunciSheet ws
    EksporLogo = ""
End Function

Private Sub TaruhLogo(ByVal doc As Object, ByVal rg As Object, ByVal f As String, ByVal lebar As Double)
    Dim ish As Object
    If f = "" Then Exit Sub
    If Dir(f) = "" Then Exit Sub
    On Error Resume Next
    Set ish = doc.InlineShapes.AddPicture(f, False, True, rg)
    If Not ish Is Nothing Then
        ish.LockAspectRatio = True
        ish.Width = lebar
        If ish.Height > lebar Then
            ish.Height = lebar
        End If
    End If
End Sub

Private Function BuatDokumen() As Object
    Dim doc As Object
    Set doc = wd.Documents.Add
    With doc.PageSetup
        .PaperSize = 7
        .TopMargin = MM(15): .BottomMargin = MM(15): .LeftMargin = MM(20): .RightMargin = MM(15)
        .FooterDistance = MM(8)
    End With
    With doc.Styles(-1)
        .Font.Name = FN
        .Font.Size = 10.5
        .ParagraphFormat.SpaceAfter = 0
        .ParagraphFormat.SpaceBefore = 0
        .ParagraphFormat.LineSpacingRule = 0
    End With
    Set BuatDokumen = doc
End Function

Private Function BersihTitikDua(ByVal s As String) As String
    s = Trim(s)
    If Left(s, 1) = ":" Then BersihTitikDua = Trim(Mid(s, 2)) Else BersihTitikDua = s
End Function

Private Sub AturFooter(ByVal doc As Object, ByVal sec As Object, Optional ByVal startNum As Long = 1, Optional ByVal diffFirst As Boolean = True)
    Dim ft As Object, rg As Object
    sec.PageSetup.DifferentFirstPageHeaderFooter = diffFirst
    sec.Footers(1).LinkToPrevious = False
    sec.Footers(2).LinkToPrevious = False
    sec.Footers(2).Range.Text = ""
    Set ft = sec.Footers(1)
    ft.Range.Text = BersihTitikDua(O("d_nama")) & "   |   " & IIf(CStr(R("Sk_Nama").Value) = "", "", CStr(R("Sk_Nama").Value)) & vbTab & "Halaman "
    ft.Range.Font.Name = FN
    ft.Range.Font.Size = 8.5
    ft.Range.ParagraphFormat.TabStops.ClearAll
    ft.Range.ParagraphFormat.TabStops.Add MM(175), 2
    Set rg = ft.Range
    rg.Collapse 0
    rg.Fields.Add rg, 33
    ft.PageNumbers.RestartNumberingAtSection = True
    ft.PageNumbers.StartingNumber = startNum
End Sub

Private Sub TulisHeaderLaporan(ByVal doc As Object, ByVal logo As String, Optional ByVal withBreak As Boolean = True)
    Dim t As Object
    If withBreak Then P doc, "", 1, False, 0, 0, 0, False, True
    Set t = Tb(doc, 1, 3)
    t.Columns(1).Width = MM(26): t.Columns(2).Width = MM(123): t.Columns(3).Width = MM(26)
    t.Cell(1, 2).Range.Text = "LAPORAN HASIL BELAJAR MURID" & vbCr & O("k_sek") & vbCr & O("k_ta")
    t.Cell(1, 2).Range.ParagraphFormat.Alignment = 1
    t.Cell(1, 2).Range.Paragraphs(1).Range.Font.Size = 13.5: t.Cell(1, 2).Range.Paragraphs(1).Range.Font.Bold = True
    t.Cell(1, 2).Range.Paragraphs(2).Range.Font.Size = 11.5: t.Cell(1, 2).Range.Paragraphs(2).Range.Font.Bold = True
    t.Cell(1, 2).Range.Paragraphs(3).Range.Font.Size = 9.5
    t.Cell(1, 2).VerticalAlignment = 1: t.Cell(1, 1).VerticalAlignment = 1: t.Cell(1, 3).VerticalAlignment = 1
    t.Borders(-3).LineStyle = 7
    TaruhLogo doc, t.Cell(1, 1).Range, logo, 54
    Ruang doc, 4
    Set t = Tb(doc, 3, 4)
    t.Columns(1).Width = MM(30): t.Columns(2).Width = MM(60): t.Columns(3).Width = MM(30): t.Columns(4).Width = MM(55)
    Sel t, 1, 1, "Nama Murid": Sel t, 1, 2, O("i_nama"), True: Sel t, 1, 3, "Kelompok/Usia": Sel t, 1, 4, O("i_kelusia"), True
    Sel t, 2, 1, "Tahun Pelajaran": Sel t, 2, 2, O("i_ta"), True: Sel t, 2, 3, "Fase": Sel t, 2, 4, O("i_fase"), True
    Sel t, 3, 1, "Semester": Sel t, 3, 2, O("i_sem"), True: Sel t, 3, 3, "NIK": Sel t, 3, 4, O("i_nik"), True
    Ruang doc, 4
End Sub

Private Sub TulisTabelIntra(ByVal doc As Object, ByVal judulElemen As String, ByVal idxAwal As Long, ByVal idxAkhir As Long, Optional ByVal tinggiBaris As Double = 62)
    Dim t As Object, i As Long, r As Long, n As Long
    n = idxAkhir - idxAwal + 1
    Set t = Tb(doc, n + 2, 3)
    t.Columns(1).Width = MM(32): t.Columns(2).Width = MM(75): t.Columns(3).Width = MM(68)
    t.Cell(1, 1).Merge t.Cell(1, 3)
    Sel t, 1, 1, judulElemen, True, 1, 10
    Abu t.Cell(1, 1)
    t.Rows(1).HeightRule = 1: t.Rows(1).Height = 18
    Sel t, 2, 1, "Lingkup Capaian Pembelajaran", True, 1, 8.5
    Sel t, 2, 2, "Deskripsi Lingkup Capaian Pembelajaran", True, 1, 8.5
    Sel t, 2, 3, "Hasil Capaian Murid", True, 1, 8.5
    Abu t.Cell(2, 1): Abu t.Cell(2, 2): Abu t.Cell(2, 3)
    t.Rows(2).HeightRule = 1: t.Rows(2).Height = 20
    r = 3
    For i = idxAwal To idxAkhir
        Sel t, r, 1, O("i" & i & "_lingkup"), True, 1, 8.5
        Sel t, r, 2, O("i" & i & "_ref"), False, 0, 8.5
        Sel t, r, 3, O("i" & i & "_cap"), False, 0, 8.5
        t.Cell(r, 1).VerticalAlignment = 0
        t.Cell(r, 2).VerticalAlignment = 0
        t.Cell(r, 3).VerticalAlignment = 0
        t.Rows(r).HeightRule = 1: t.Rows(r).Height = tinggiBaris
        r = r + 1
    Next i
    t.Borders.Enable = True
End Sub

Private Sub TulisTabelDPL(ByVal doc As Object, ByVal idxAwal As Long, ByVal idxAkhir As Long)
    Dim t As Object, i As Long, r As Long, n As Long
    n = idxAkhir - idxAwal + 1
    Set t = Tb(doc, n + 1, 4)
    t.Columns(1).Width = MM(9): t.Columns(2).Width = MM(32): t.Columns(3).Width = MM(66): t.Columns(4).Width = MM(68)
    Sel t, 1, 1, "No", True, 1, 8.5
    Sel t, 1, 2, "Dimensi", True, 1, 8.5
    Sel t, 1, 3, "Deskripsi Dimensi", True, 1, 8.5
    Sel t, 1, 4, "Capaian Dimensi", True, 1, 8.5
    Abu t.Cell(1, 1): Abu t.Cell(1, 2): Abu t.Cell(1, 3): Abu t.Cell(1, 4)
    t.Rows(1).HeightRule = 1: t.Rows(1).Height = 20
    r = 2
    For i = idxAwal To idxAkhir
        Sel t, r, 1, CStr(i), False, 1, 8.5
        Sel t, r, 2, O("d" & i & "_nama"), True, 1, 8.5
        Sel t, r, 3, O("d" & i & "_ref"), False, 0, 8
        Sel t, r, 4, O("d" & i & "_cap"), False, 0, 8.5
        t.Cell(r, 1).VerticalAlignment = 0
        t.Cell(r, 2).VerticalAlignment = 0
        t.Cell(r, 3).VerticalAlignment = 0
        t.Cell(r, 4).VerticalAlignment = 0
        t.Rows(r).HeightRule = 1: t.Rows(r).Height = 62
        r = r + 1
    Next i
    t.Borders.Enable = True
End Sub

Private Sub TulisMurid(ByVal doc As Object, ByVal urut As Long, ByVal logo As String)
    Dim t As Object, i As Long, pr As Object, sudahHeader As Boolean
    Dim lab As Variant, nm As Variant
    Dim isSem2 As Boolean, sem1Total As Long

    isSem2 = (KodeSemester() = "2")
    sem1Total = 3 + IIf(Aktif("LS"), 1, 0) + IIf(Aktif("Projek"), 1, 0) + IIf(Aktif("G7"), 1, 0) + 1

    If urut > 1 Then
        doc.Paragraphs(doc.Paragraphs.Count).Range.InsertBreak 2
    End If
    If isSem2 Then
        AturFooter doc, doc.Sections(doc.Sections.Count), sem1Total + 1, False
    Else
        AturFooter doc, doc.Sections(doc.Sections.Count), 1, True
    End If

    If Not isSem2 Then
        ' ===== Halaman 1: sampul =====
        Ruang doc, 20
        P doc, "LAPORAN", 22, True, 1, 4, 0
        P doc, "HASIL BELAJAR MURID", 22, True, 1, 4, 0
        P doc, "PENDIDIKAN ANAK USIA DINI (PAUD)", 13, True, 1, 18, 0
        Set pr = doc.Paragraphs(doc.Paragraphs.Count)
        pr.Alignment = 1
        TaruhLogo doc, pr.Range, logo, 120
        doc.Content.InsertParagraphAfter
        P doc, "", 10.5, False, 1, 40
        P doc, "NAMA ANAK DIDIK", 10, True, 1, 3
        Set t = Tb(doc, 1, 1)
        t.Columns(1).Width = MM(125): t.Rows.Alignment = 1
        Sel t, 1, 1, O("c_nama"), True, 1, 18
        Kotak t.Cell(1, 1): t.Rows(1).HeightRule = 1: t.Rows(1).Height = 40
        P doc, "", 10, False, 1, 14
        P doc, "NOMOR INDUK SISWA NASIONAL (NISN)", 10, True, 1, 3
        Set t = Tb(doc, 1, 1)
        t.Columns(1).Width = MM(125): t.Rows.Alignment = 1
        Sel t, 1, 1, O("c_nisn"), True, 1, 15
        Kotak t.Cell(1, 1): t.Rows(1).HeightRule = 1: t.Rows(1).Height = 30
        P doc, "", 10, False, 1, 40
        P doc, O("c_semta"), 12, True, 1, 4
        P doc, O("c_kel"), 12, True, 1, 50
        P doc, O("sek_nama"), 18, True, 1, 4
        P doc, O("sek_a1"), 10.5, False, 1, 2
        P doc, O("sek_a2"), 10.5, False, 1, 2
        P doc, O("sek_kontak"), 10.5, False, 1, 0

        ' ===== Halaman 2: identitas satuan dan data diri =====
        P doc, "IDENTITAS SATUAN PAUD", 12.5, True, 1, 6, 0, True, True
        lab = Array("Nama Satuan PAUD", "NPSN", "Alamat (jalan / dusun)", "Desa / Kelurahan", "Kecamatan", "Kabupaten / Kota", "Provinsi", "Kode Pos", "Telepon / HP", "Email")
        nm = Array("s_nama", "s_npsn", "s_alamat", "s_desa", "s_kec", "s_kab", "s_prov", "s_pos", "s_telp", "s_email")
        Set t = Tb(doc, 10, 2)
        t.Columns(1).Width = MM(45): t.Columns(2).Width = MM(130)
        For i = 0 To 9
            Sel t, i + 1, 1, CStr(lab(i))
            Sel t, i + 1, 2, O(CStr(nm(i)))
            t.Rows(i + 1).HeightRule = 2: t.Rows(i + 1).Height = 15.5
        Next i
        P doc, "", 10, False, 0, 8
        P doc, "DATA DIRI ANAK DIDIK", 12.5, True, 1, 6, 0, True
        lab = Array("Nama Lengkap", "Nama Panggilan", "NISN / NIS", "NIK", "Jenis Kelamin", "Tempat, Tanggal Lahir", "Agama", "Anak ke", "Nama Ayah", "Nama Ibu", "Pekerjaan Ayah", "Pekerjaan Ibu", "No. HP Orang Tua", "Alamat", "Desa / Kelurahan", "Kode Pos", "Kecamatan", "Kabupaten / Kota", "Provinsi")
        nm = Array("d_nama", "d_pang", "d_nisn", "d_nik", "d_jk", "d_ttl", "d_agama", "d_anak", "d_ayah", "d_ibu", "d_kerja_ayah", "d_kerja_ibu", "d_hp", "d_alamat", "d_desa", "d_pos", "d_kec", "d_kab", "d_prov")
        Set t = Tb(doc, 19, 3)
        t.Columns(1).Width = MM(45): t.Columns(2).Width = MM(100): t.Columns(3).Width = MM(30)
        For i = 0 To 18
            Sel t, i + 1, 1, CStr(lab(i))
            Sel t, i + 1, 2, O(CStr(nm(i))), (i = 0)
            t.Rows(i + 1).HeightRule = 2: t.Rows(i + 1).Height = 15
        Next i
        t.Cell(1, 3).Merge t.Cell(7, 3)
        Kotak t.Cell(1, 3)
        P doc, "", 10, False, 0, 10
        P doc, O("titimangsa"), 10.5, False, 2, 2
        P doc, "Kepala " & IIf(CStr(R("Sk_Nama").Value) = "", "PAUD", CStr(R("Sk_Nama").Value)), 10.5, False, 2, 46
        P doc, O("kepsek"), 10.5, True, 2, 0
        P doc, O("kepsek_nip"), 10.5, False, 2, 0
    End If

    ' ===== Halaman 3 (atau Hal 8 pada Semester 2): Header + 1. Intrakurikuler (NAB + Jati Diri) =====
    TulisHeaderLaporan doc, logo, (Not isSem2)
    sudahHeader = True
    If Aktif("NAB") Or Aktif("JD") Then
        P doc, "1. Intrakurikuler", 11, True, 0, 3
        If Aktif("NAB") Then TulisTabelIntra doc, CStr(R("Sk_LabelNAB").Value), 1, 3, 62
        If Aktif("NAB") And Aktif("JD") Then Ruang doc, 6
        If Aktif("JD") Then TulisTabelIntra doc, CStr(R("Sk_LabelJD").Value), 4, 6, 58
    End If

    ' ===== Halaman 4: Intrakurikuler - Dasar-Dasar Literasi dan STEAM (6 Lingkup) =====
    If Aktif("LS") Then
        P doc, "", 1, False, 0, 0, 0, False, True
        TulisTabelIntra doc, CStr(R("Sk_LabelLS").Value), 7, 12, 72
    End If

    ' ===== Halaman 5: Kokurikuler - a. Delapan Dimensi Profil Lulusan (1-8) =====
    If Aktif("Projek") Then
        P doc, "", 1, False, 0, 0, 0, False, True
        P doc, "2. Kokurikuler", 11, True, 0, 2
        P doc, CStr(R("Sk_LabelProjek").Value), 10, True, 0, 2
        P doc, "Nama Kegiatan : " & O("dpl_kegiatan"), 9.5, True, 0, 4
        TulisTabelDPL doc, 1, 8
    End If

    ' ===== Halaman 6: Kokurikuler - b. Tujuh Kebiasaan Murid Indonesia Hebat =====
    If Aktif("G7") Then
        P doc, "", 1, False, 0, 0, 0, False, True
        If Not Aktif("Projek") Then P doc, "2. Kokurikuler", 11, True, 0, 2
        P doc, CStr(R("Sk_LabelG7").Value), 10.5, True, 0, 6
        Set t = Tb(doc, 8, 5)
        t.Columns(1).Width = MM(10): t.Columns(2).Width = MM(35): t.Columns(3).Width = MM(28): t.Columns(4).Width = MM(52): t.Columns(5).Width = MM(50)
        Sel t, 1, 1, "No", True, 1, 9.5: Sel t, 1, 2, "Pembiasaan", True, 1, 9.5
        Sel t, 1, 3, "Capaian", True, 1, 9.5: Sel t, 1, 4, "Refleksi", True, 1, 9.5: Sel t, 1, 5, "Tindak Lanjut", True, 1, 9.5
        For i = 1 To 5
            Abu t.Cell(1, i)
        Next i
        t.Rows(1).HeightRule = 1: t.Rows(1).Height = 22
        For i = 1 To 7
            Sel t, i + 1, 1, CStr(i), False, 1, 9
            Sel t, i + 1, 2, O("g" & i & "_nama"), True, 1, 9
            Sel t, i + 1, 3, O("g" & i & "_cap"), False, 1, 9
            Sel t, i + 1, 4, O("g" & i & "_ref"), False, 0, 8.5
            Sel t, i + 1, 5, O("g" & i & "_tl"), False, 0, 8.5
            t.Cell(i + 1, 1).VerticalAlignment = 0
            t.Cell(i + 1, 2).VerticalAlignment = 0
            t.Cell(i + 1, 3).VerticalAlignment = 1
            t.Cell(i + 1, 4).VerticalAlignment = 0
            t.Cell(i + 1, 5).VerticalAlignment = 0
            t.Rows(i + 1).HeightRule = 1: t.Rows(i + 1).Height = 72
        Next i
        t.Borders.Enable = True
    End If

    ' ===== Halaman 7: Pertumbuhan, Kehadiran, Refleksi Orang Tua & Tanda Tangan =====
    If Not sudahHeader Then
        TulisHeaderLaporan doc, logo
    Else
        P doc, "", 1, False, 0, 0, 0, False, True
    End If
    P doc, "DATA PERTUMBUHAN DAN KEHADIRAN", 11, True, 1, 6, 0, True
    Set t = Tb(doc, 2, 2)
    t.Columns(1).Width = MM(87.5): t.Columns(2).Width = MM(87.5)
    t.Cell(1, 1).Merge t.Cell(1, 2)
    Sel t, 1, 1, "PERTUMBUHAN ANAK", True: Abu t.Cell(1, 1)
    Sel t, 2, 1, O("i_tb"), False, 1: Sel t, 2, 2, O("i_bb"), False, 1
    t.Borders.Enable = True
    Ruang doc, 6
    Set t = Tb(doc, 2, 3)
    t.Columns(1).Width = MM(58.3): t.Columns(2).Width = MM(58.3): t.Columns(3).Width = MM(58.4)
    t.Cell(1, 1).Merge t.Cell(1, 3)
    Sel t, 1, 1, "KEHADIRAN", True: Abu t.Cell(1, 1)
    Sel t, 2, 1, O("h_s"), False, 1: Sel t, 2, 2, O("h_i"), False, 1: Sel t, 2, 3, O("h_a"), False, 1
    t.Borders.Enable = True
    Ruang doc, 6
    Set t = Tb(doc, 2, 1)
    t.Columns(1).Width = MM(175)
    Sel t, 1, 1, "REFLEKSI ORANG TUA / WALI", True: Abu t.Cell(1, 1)
    Sel t, 2, 1, O("refleksi")
    t.Rows(2).HeightRule = 1: t.Rows(2).Height = 75
    t.Cell(2, 1).VerticalAlignment = 0
    t.Borders.Enable = True
    P doc, O("keterangan"), 8.5, False, 0, 10, 6, False, False, True
    P doc, O("titimangsa"), 10.5, False, 2, 4
    Set t = Tb(doc, 4, 3)
    t.Columns(1).Width = MM(58.3): t.Columns(2).Width = MM(58.3): t.Columns(3).Width = MM(58.4)
    Sel t, 1, 1, "Orang Tua / Wali", False, 1
    Sel t, 1, 2, "Kepala " & IIf(CStr(R("Sk_Nama").Value) = "", "PAUD", CStr(R("Sk_Nama").Value)), False, 1
    Sel t, 1, 3, "Guru Kelompok", False, 1
    t.Rows(2).HeightRule = 2: t.Rows(2).Height = 52
    Sel t, 3, 1, "(____________________)", False, 1
    Sel t, 3, 2, O("p3_kepsek"), True, 1
    Sel t, 3, 3, O("p3_guru"), True, 1
    Sel t, 4, 2, IIf(CStr(R("Sk_NIP").Value) = "", "", "NIP. " & CStr(R("Sk_NIP").Value)), False, 1
End Sub

Private Sub SimpanDoc(ByVal doc As Object, ByVal f As String)
    On Error Resume Next
    doc.SaveAs2 f, 12
    If Err.Number <> 0 Then
        Err.Clear
        doc.SaveAs f, 12
    End If
End Sub

Private Sub SelesaiWord(ByVal doc As Object)
    On Error Resume Next
    If Not doc Is Nothing Then doc.Close False
    If Not wd Is Nothing Then wd.Quit
    Set wd = Nothing
End Sub

Public Sub UnduhWordMurid()
    Dim doc As Object, p As String, f As String, logo As String
    On Error GoTo EH
    If Not MuridDipilih() Then Exit Sub
    Application.ScreenUpdating = False
    modCetak.TerapkanTampilan
    p = FolderRaport()
    logo = EksporLogo()
    Set wd = CreateObject("Word.Application")
    wd.Visible = False
    Set doc = BuatDokumen()
    TulisMurid doc, 1, logo
    f = p & "\" & NamaFile(CStr(R("PilihMurid").Value)) & ".docx"
    SimpanDoc doc, f
    SelesaiWord doc
    Application.ScreenUpdating = True
    BukaFolder p
    MsgBox "File Word raport sudah dibuat di folder Raport.", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    Dim pesan As String
    pesan = Err.Description
    SelesaiWord doc
    Application.ScreenUpdating = True
    MsgBox "Tidak dapat membuat file Word (pastikan Microsoft Word terpasang): " & pesan, vbExclamation, "Aplikasi Raport PAUD"
End Sub

Public Sub UnduhWordSemua()
    Dim doc As Object, p As String, f As String, logo As String, i As Long, n As Long, asal As String
    On Error GoTo EH
    n = JumlahMurid()
    If n = 0 Then MsgBox "Belum ada murid di sheet MURID.", vbInformation, "Aplikasi Raport PAUD": Exit Sub
    asal = CStr(R("PilihMurid").Value)
    Application.ScreenUpdating = False
    modCetak.TerapkanTampilan
    p = FolderRaport()
    logo = EksporLogo()
    Set wd = CreateObject("Word.Application")
    wd.Visible = False
    Set doc = BuatDokumen()
    For i = 1 To n
        Application.StatusBar = "Membuat Word " & i & " dari " & n & " murid..."
        BukaProteksi Wsh("CETAK")
        R("PilihMurid").Value = NamaMurid(i)
        KunciSheet Wsh("CETAK")
        Application.Calculate
        TulisMurid doc, i, logo
    Next i
    f = p & "\Raport_Semua_Murid_Sem" & KodeSemester() & "_" & Replace(CStr(R("Sk_TA").Value), "/", "-") & ".docx"
    SimpanDoc doc, f
    SelesaiWord doc
    BukaProteksi Wsh("CETAK")
    R("PilihMurid").Value = asal
    KunciSheet Wsh("CETAK")
    Application.StatusBar = False
    Application.ScreenUpdating = True
    BukaFolder p
    MsgBox "File Word gabungan " & n & " murid sudah dibuat di folder Raport.", vbInformation, "Aplikasi Raport PAUD"
    Exit Sub
EH:
    Dim pesan As String
    pesan = Err.Description
    SelesaiWord doc
    On Error Resume Next
    BukaProteksi Wsh("CETAK")
    R("PilihMurid").Value = asal
    KunciSheet Wsh("CETAK")
    Application.StatusBar = False
    Application.ScreenUpdating = True
    MsgBox "Proses berhenti (pastikan Microsoft Word terpasang): " & pesan, vbExclamation, "Aplikasi Raport PAUD"
End Sub
