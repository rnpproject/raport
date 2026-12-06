Attribute VB_Name = "modBankData"
Option Explicit
Public gB(1 To 500, 1 To 4) As String
Public gN As Long

Private Sub A(ByVal x As String, ByVal l As String, ByVal k As String, Optional ByVal tl As String = "")
    gN = gN + 1
    gB(gN, 1) = x: gB(gN, 2) = l: gB(gN, 3) = k: gB(gN, 4) = tl
End Sub

Private Sub Bagian1()
    A "Nilai Agama", "BB", "{panggilan} belum menunjukkan kebiasaan berdoa sebelum dan sesudah kegiatan serta belum mau mengikuti praktik ibadah bersama. Di rumah, biasakan mengajak {panggilan} berdoa singkat sebelum makan dan tidur."
    A "Nilai Agama", "BB", "Di {sekolah}, {panggilan} masih memerlukan bimbingan penuh untuk mengenal ucapan salam dan mengikuti gerakan ibadah sederhana. Beri contoh ucapan salam dan doa harian secara rutin di rumah."
    A "Nilai Agama", "BB", "{panggilan} belum tertarik mengikuti kegiatan keagamaan maupun menghafal doa pendek harian. Ajak {panggilan} mendengarkan cerita atau lagu keagamaan yang menyenangkan bersama keluarga."
    A "Nilai Agama", "MB", "{panggilan} mulai mau mengikuti praktik shalat fardu, shalat duha, dan doa bersama dengan bimbingan guru. Di rumah, dampingi {panggilan} agar semakin terbiasa beribadah bersama keluarga."
    A "Nilai Agama", "MB", "Di {sekolah}, {panggilan} mulai melafalkan doa pendek sebelum kegiatan meskipun masih perlu diingatkan. Ulangi doa sebelum makan bersama setiap hari agar {panggilan} semakin hafal."
    A "Nilai Agama", "MB", "{panggilan} mulai mengenal ciptaan Tuhan dan menirukan gerakan ibadah sederhana bersama teman. Beri pujian hangat setiap kali {panggilan} berdoa dengan tertib."
    A "Nilai Agama", "BSH", "{panggilan} sudah terbiasa mengikuti praktik shalat fardu dan shalat duha bersama serta membaca doa harian dengan tertib. Pertahankan kebiasaan baik ini dengan beribadah bersama di rumah."
    A "Nilai Agama", "BSH", "Di {sekolah}, {panggilan} hafal doa sebelum dan sesudah kegiatan serta mengucapkan salam kepada guru dan teman tanpa diingatkan. Ajak {panggilan} membaca doa bepergian saat keluar rumah."
    A "Nilai Agama", "BSH", "{panggilan} menunjukkan sikap menghargai waktu ibadah dan menyayangi sesama ciptaan Tuhan dengan baik. Dampingi {panggilan} memahami makna syukur dalam kegiatan sehari-hari."
    A "Nilai Agama", "BSB", "{panggilan} sangat terbiasa melaksanakan praktik shalat fardu, shalat duha, dan berdoa dengan khusyuk serta berani memimpin doa teman-temannya. Beri peran memimpin doa bersama keluarga di rumah."
    A "Nilai Agama", "BSB", "Di {sekolah}, {panggilan} menjalankan ibadah sederhana secara mandiri dan mengajak teman untuk berdoa sebelum belajar. Ajak {panggilan} mendengarkan kisah teladan sebelum tidur."
    A "Nilai Agama", "BSB", "{panggilan} hafal berbagai doa harian dan menunjukkan perilaku religius yang konsisten dalam keseharian. Dukung terus semangat ibadah {panggilan} dengan teladan yang baik di rumah."
    A "Budi Pekerti", "BB", "{panggilan} masih membutuhkan bimbingan penuh untuk merapikan peralatan belajar sendiri dan belum terbiasa bersikap santun kepada teman. Latih {panggilan} membereskan mainan sendiri setelah bermain."
    A "Budi Pekerti", "BB", "Di {sekolah}, {panggilan} belum terbiasa mengucapkan terima kasih atau maaf dan masih sulit berbagi alat belajar. Biasakan memberi contoh kata santun dan berbagi di lingkungan rumah."
    A "Budi Pekerti", "BB", "{panggilan} masih memerlukan pendampingan saat berinteraksi agar dapat berbicara lembut dan menghargai teman yang berbeda. Beri arahan sederhana tentang sikap saling menyayangi di rumah."
    A "Budi Pekerti", "MB", "{panggilan} sudah mulai terbiasa merapikan tempat duduk dan peralatan sekolahnya sendiri dengan sedikit bantuan guru. Beri kesempatan {panggilan} menyiapkan tas sekolahnya sendiri di rumah."
    A "Budi Pekerti", "MB", "Di {sekolah}, {panggilan} mulai menunjukkan sikap jujur, mau berbagi, dan mengucapkan terima kasih saat diingatkan. Puji setiap usaha {panggilan} ketika bersikap sopan dan jujur."
    A "Budi Pekerti", "MB", "{panggilan} mulai menghargai teman dan bersikap ramah saat bermain bersama meskipun kadang masih perlu diarahkan. Ajak {panggilan} membantu tugas ringan di rumah secara rutin."
End Sub

Private Sub Bagian2()
    A "Budi Pekerti", "BSH", "{panggilan} sudah terbiasa merapikan tempat duduk dan semua peralatan sekolahnya sendiri tanpa bantuan orang lain. Libatkan {panggilan} dalam tanggung jawab kecil di rumah, seperti merapikan sepatu."
    A "Budi Pekerti", "BSH", "Di {sekolah}, {panggilan} bersikap kasih sayang, jujur, dan sopan kepada guru serta teman yang berbeda latar belakang. Apresiasi sikap baik {panggilan} melalui percakapan sebelum tidur."
    A "Budi Pekerti", "BSH", "{panggilan} menunjukkan tanggung jawab atas barang miliknya dan mau menolong teman yang membutuhkan bantuan. Beri kepercayaan pada {panggilan} untuk membantu adik atau anggota keluarga."
    A "Budi Pekerti", "BSB", "{panggilan} selalu merapikan tempat duduk dan peralatan sekolah dengan cekatan serta menjadi teladan sikap santun dan jujur bagi teman. Pertahankan dengan memberi apresiasi dan teladan."
    A "Budi Pekerti", "BSB", "Di {sekolah}, {panggilan} menunjukkan kepedulian tinggi, adil saat bermain, dan menghargai setiap teman tanpa membeda-bedakan. Libatkan {panggilan} dalam kegiatan berbagi di lingkungan rumah."
    A "Budi Pekerti", "BSB", "{panggilan} bertanggung jawab menyelesaikan tugasnya dan tulus membantu guru maupun teman tanpa diminta. Terus dukung kepekaan sosial {panggilan} dalam kegiatan sehari-hari."
    A "Rasa Syukur", "BB", "{panggilan} masih perlu dibimbing untuk membuang sampah pada tempatnya dan menjaga kebersihan diri setelah bermain. Biasakan mencuci tangan bersama sebelum makan dan setelah bermain di luar."
    A "Rasa Syukur", "BB", "Di {sekolah}, {panggilan} belum menunjukkan kebiasaan menjaga kerapian pakaian serta masih perlu diingatkan agar mau makan makanan sehat. Ajak {panggilan} mengenal manfaat menjaga kesehatan tubuh."
    A "Rasa Syukur", "BB", "{panggilan} masih memerlukan bantuan penuh saat mencuci tangan, merapikan baju, dan menghabiskan bekal makanannya. Latih kebiasaan hidup bersih langkah demi langkah di rumah."
    A "Rasa Syukur", "MB", "{panggilan} sudah mulai terbiasa membuang sampah pada tempatnya dan mencuci tangan setelah kegiatan dengan arahan guru. Sediakan tempat sampah khusus di rumah agar kebiasaan ini terjaga."
    A "Rasa Syukur", "MB", "Di {sekolah}, {panggilan} mulai menjaga kebersihan diri dan mau mencoba makanan sehat yang dibawa sebagai wujud syukur. Beri pujian saat {panggilan} menjaga tubuhnya tetap bersih."
    A "Rasa Syukur", "MB", "{panggilan} mulai merapikan pakaian serta bersyukur atas nikmat kesehatan yang diberikan Tuhan. Ajak {panggilan} menyiram tanaman atau merawat lingkungan rumah sebagai bentuk syukur."
    A "Rasa Syukur", "BSH", "{panggilan} terbiasa membuang sampah pada tempatnya, mencuci tangan sebelum makan, dan menjaga kebersihan diri dengan baik. Dukung kebiasaan sehat ini dengan menyediakan makanan bergizi di rumah."
    A "Rasa Syukur", "BSH", "Di {sekolah}, {panggilan} menghargai dirinya dengan menjaga kesehatan, menghabiskan makanan, dan menjaga kebersihan kelas. Ajak {panggilan} menyebutkan hal yang disyukuri setiap hari."
    A "Rasa Syukur", "BSH", "{panggilan} sadar akan pentingnya menjaga kebersihan tubuh dan lingkungan sebagai tanda syukur kepada Tuhan. Beri contoh merawat barang dan lingkungan sekitar secara konsisten."
    A "Rasa Syukur", "BSB", "{panggilan} selalu menjaga kebersihan diri, membuang sampah pada tempatnya tanpa diingatkan, dan mengingatkan teman agar hidup bersih. Apresiasi kepedulian {panggilan} terhadap kesehatan diri."
    A "Rasa Syukur", "BSB", "Di {sekolah}, {panggilan} sangat menjaga kebersihan pakaian, rajin mencuci tangan, dan menghargai makanan sebagai rezeki dari Tuhan. Beri peran menjaga kebersihan area bermain di rumah."
    A "Rasa Syukur", "BSB", "{panggilan} menunjukkan rasa syukur yang tinggi dengan merawat diri, makan makanan bergizi, serta menjaga kelestarian lingkungan sekitar. Terus tanamkan kebiasaan bersyukur setiap hari."
End Sub

Private Sub Bagian3()
    A "Identitas Diri", "BB", "{panggilan} belum mengenali huruf pada namanya sendiri dan masih ragu memperkenalkan diri di depan teman. Ajak {panggilan} mengenal nama lengkap serta anggota keluarganya melalui foto di rumah."
    A "Identitas Diri", "BB", "Di {sekolah}, {panggilan} masih memerlukan pendampingan untuk menyebutkan identitas dirinya seperti jenis kelamin, agama, dan alamat rumah. Latih dengan tanya jawab santai setiap hari."
    A "Identitas Diri", "BB", "{panggilan} belum percaya diri menunjukkan hasil karyanya dan masih malu menyebutkan identitas dirinya di kelompok. Beri dorongan positif dan kenalkan budaya keluarga di rumah."
    A "Identitas Diri", "MB", "{panggilan} sudah mulai mengetahui penulisan namanya sendiri serta dapat menyebutkan nama orang tua dengan bimbingan. Ajak {panggilan} menebalkan huruf namanya di rumah sambil bermain."
    A "Identitas Diri", "MB", "Di {sekolah}, {panggilan} mulai mengenali ciri khas dirinya dan menyadari perannya sebagai bagian dari keluarga. Ceritakan silsilah sederhana keluarga dan kebiasaan baik di lingkungan rumah."
    A "Identitas Diri", "MB", "{panggilan} mulai berani memperkenalkan nama panggilan serta mengenal keragaman budaya dan agama teman-temannya. Beri kesempatan {panggilan} bercerita tentang keluarganya."
    A "Identitas Diri", "BSH", "{panggilan} sudah mengetahui penulisan namanya sendiri, mampu menyebutkan identitas diri lengkap, dan bangga terhadap keluarganya. Ajak {panggilan} menulis namanya pada barang pribadinya."
    A "Identitas Diri", "BSH", "Di {sekolah}, {panggilan} mengenali dirinya sebagai bagian dari keluarga dan bangsa Indonesia serta menghargai keragaman budaya teman. Kenalkan lagu atau permainan tradisional bersama keluarga."
    A "Identitas Diri", "BSH", "{panggilan} tampil percaya diri menyebutkan identitas dirinya, agama yang dianut, serta hal-hal yang disukainya. Dukung minat dan bakat {panggilan} dalam kegiatan sehari-hari."
    A "Identitas Diri", "BSB", "{panggilan} sudah mampu menuliskan namanya sendiri dengan rapi serta menjelaskan identitas diri dan keluarganya dengan percaya diri. Beri kesempatan {panggilan} membuat label nama sendiri."
    A "Identitas Diri", "BSB", "Di {sekolah}, {panggilan} bangga dengan budaya dan identitas dirinya serta antusias mengenal keberagaman teman di sekitarnya. Ajak {panggilan} mengunjungi tempat budaya atau membaca buku nusantara."
    A "Identitas Diri", "BSB", "{panggilan} menunjukkan pemahaman yang baik tentang dirinya sebagai bagian dari keluarga, sekolah, dan masyarakat. Terus fasilitasi rasa percaya diri {panggilan} di rumah."
    A "Sosial Emosional", "BB", "{panggilan} masih sulit mengendalikan emosi saat keinginannya belum terpenuhi dan masih berebut mainan dengan teman. Dampingi {panggilan} menenangkan diri dengan menarik napas saat kesal."
    A "Sosial Emosional", "BB", "Di {sekolah}, {panggilan} belum mau bergabung dalam permainan kelompok dan masih sulit berpisah dari orang tua di pagi hari. Bangun rutinitas pagi yang tenang dan penuh pelukan hangat."
    A "Sosial Emosional", "BB", "{panggilan} belum dapat mengungkapkan perasaannya dengan kata sederhana dan belum memahami perasaan teman di sekitarnya. Beri contoh kata perasaan seperti senang atau sedih di rumah."
    A "Sosial Emosional", "MB", "{panggilan} mulai mau bermain bersama teman tanpa berebut mainan meskipun sesekali masih perlu diingatkan guru. Latih {panggilan} menunggu giliran saat bermain bersama keluarga di rumah."
    A "Sosial Emosional", "MB", "Di {sekolah}, {panggilan} mulai belajar menghibur teman yang sedih dan mengungkapkan perasaannya dengan kalimat sederhana. Dengarkan cerita perasaan {panggilan} sepulang sekolah."
    A "Sosial Emosional", "MB", "{panggilan} mulai mengikuti aturan kelas dan belajar bersabar saat menunggu giliran kegiatan. Beri pujian setiap kali {panggilan} berhasil menahan diri dan berbagi dengan teman."
End Sub

Private Sub Bagian4()
    A "Sosial Emosional", "BSH", "{panggilan} sudah tahu cara menghibur teman yang sedang sedih dan mulai terbiasa bermain tanpa berebut mainan. Pertahankan sikap empati ini dengan sering berdiskusi tentang perasaan di rumah."
    A "Sosial Emosional", "BSH", "Di {sekolah}, {panggilan} mampu mengelola emosinya dengan baik, menaati aturan belajar, dan nyaman bekerja sama dengan teman. Libatkan {panggilan} dalam permainan papan keluarga."
    A "Sosial Emosional", "BSH", "{panggilan} percaya diri mengungkapkan pendapat serta mampu menenangkan diri saat mengalami kekecewaan kecil. Beri dukungan agar {panggilan} selalu jujur menyampaikan perasaannya."
    A "Sosial Emosional", "BSB", "{panggilan} sangat peka terhadap perasaan teman, sigap menghibur teman yang sedih, dan selalu bermain rukun tanpa berebut. Apresiasi kecerdasan emosi {panggilan} dalam keseharian."
    A "Sosial Emosional", "BSB", "Di {sekolah}, {panggilan} mampu menyelesaikan perselisihan kecil secara damai dan mengajak teman menaati aturan kelas. Beri kepercayaan {panggilan} menjadi pemimpin permainan di rumah."
    A "Sosial Emosional", "BSB", "{panggilan} menunjukkan kematangan emosi yang sangat baik, sabar bergantian, dan menjaga suasana belajar tetap ceria. Terus jaga komunikasi terbuka bersama {panggilan} di rumah."
    A "Fisik Motorik", "BB", "{panggilan} masih membutuhkan bantuan saat melompat, menjaga keseimbangan, serta memegang gunting dan alat tulis. Ajak {panggilan} bermain meremas plastisin dan berjalan di garis lurus di rumah."
    A "Fisik Motorik", "BB", "Di {sekolah}, {panggilan} belum terampil menggunting dan menempel serta masih perlu dibantu saat mengancingkan baju atau memakai sepatu. Latih kemandirian jari tangan dalam aktivitas harian."
    A "Fisik Motorik", "BB", "{panggilan} belum percaya diri mengikuti senam dan gerak berirama serta cepat lelah saat kegiatan fisik. Ajak {panggilan} bermain bola atau berjalan santai di pagi hari."
    A "Fisik Motorik", "MB", "{panggilan} mulai berani melompat, berlari, serta mencoba menggunting dan menempel dengan bimbingan guru. Sediakan kertas bekas dan lem aman untuk berlatih menggunting di rumah."
    A "Fisik Motorik", "MB", "Di {sekolah}, {panggilan} mulai terampil meronce, menyusun balok, dan mengikuti gerakan senam sederhana. Dukung dengan kegiatan bermain di halaman rumah setiap sore."
    A "Fisik Motorik", "MB", "{panggilan} mulai mampu makan sendiri, memakai sepatu, dan merasakan berbagai tekstur benda melalui kegiatan taktil. Beri waktu lebih agar {panggilan} berlatih mandiri di rumah."
    A "Fisik Motorik", "BSH", "{panggilan} sudah bisa melakukan gerak melompat, meloncat, berlari, menggunting, dan menempel dengan baik dan seimbang. Sediakan variasi permainan ketangkasan fisik di rumah."
    A "Fisik Motorik", "BSH", "Di {sekolah}, {panggilan} terampil menggunakan jari tangan untuk melipat, menggambar, dan merawat keperluannya sendiri secara mandiri. Libatkan {panggilan} menyiapkan perlengkapan sekolah."
    A "Fisik Motorik", "BSH", "{panggilan} mengikuti kegiatan olahraga dan gerak taktil dengan antusias sehingga mendukung kemandiriannya sehari-hari. Ajak {panggilan} berolahraga ringan bersama keluarga di akhir pekan."
    A "Fisik Motorik", "BSB", "{panggilan} sangat lincah melompat, meloncat, dan berlari serta sangat rapi saat menggunting dan menempel bentuk rumit. Beri tantangan kerajinan tangan yang lebih detail di rumah."
    A "Fisik Motorik", "BSB", "Di {sekolah}, {panggilan} menunjukkan koordinasi motorik kasar, halus, dan taktil yang matang serta mandiri dalam setiap aktivitas. Fasilitasi bakat gerak dan keterampilan tangan {panggilan}."
    A "Fisik Motorik", "BSB", "{panggilan} menguasai berbagai gerakan keseimbangan dan keterampilan jari dengan sangat baik serta membantu teman yang kesulitan. Terus dukung aktivitas fisik kreatif di rumah."
End Sub

Private Sub Bagian5()
    A "Literasi", "BB", "{panggilan} belum tertarik menyimak cerita bergambar dan masih malu menceritakan kegiatannya secara lisan. Biasakan membacakan buku cerita selama 10 menit setiap malam sebelum tidur."
    A "Literasi", "BB", "Di {sekolah}, {panggilan} belum mengenali bunyi huruf maupun simbol sederhana serta masih perlu dipancing untuk bertanya. Ajak {panggilan} bercakap-cakap tentang kegiatan harian di rumah."
    A "Literasi", "BB", "{panggilan} belum mau menirukan coretan bermakna dan belum memahami pesan sederhana yang disampaikan guru. Beri buku bergambar berwarna cerah untuk menarik minat baca {panggilan}."
    A "Literasi", "MB", "{panggilan} mulai mau menyimak cerita pendek dan menceritakan kembali pengalaman sederhananya dengan bantuan pertanyaan guru. Ajak {panggilan} menebak gambar saat membaca bersama."
    A "Literasi", "MB", "Di {sekolah}, {panggilan} mulai mengenal beberapa huruf vokal dan bunyi awal kata melalui lagu dan permainan kartu huruf. Cari huruf yang sama pada kemasan atau tulisan di rumah."
    A "Literasi", "MB", "{panggilan} mulai mencoret dan membentuk huruf sederhana untuk mengekspresikan gagasannya di kertas. Sediakan alat tulis aman agar {panggilan} bebas berkreasi setiap hari."
    A "Literasi", "BSH", "{panggilan} sangat aktif ketika menceritakan kegiatannya kepada teman dan guru serta memahami pesan cerita dengan baik. Ajak {panggilan} mendongeng ulang cerita yang dibaca di rumah."
    A "Literasi", "BSH", "Di {sekolah}, {panggilan} mengenal bunyi huruf, kosakata baru, dan berani mengajukan pertanyaan saat berdiskusi bersama teman. Perkaya kosakata {panggilan} lewat buku cerita beragam tema."
    A "Literasi", "BSH", "{panggilan} mampu menyimak pembicaraan dengan baik dan menuliskan simbol atau kata sederhana sesuai idenya. Dukung kebiasaan menulis pesan singkat atau menggambar cerita di rumah."
    A "Literasi", "BSB", "{panggilan} sangat lancar dan ekspresif menceritakan pengalamannya kepada teman dan guru serta aktif bertanya dengan kalimat runtut. Kenalkan buku cerita dengan alur lebih panjang di rumah."
    A "Literasi", "BSB", "Di {sekolah}, {panggilan} memiliki kesadaran fonemik dan keaksaraan yang kuat sehingga mampu membaca kata sederhana dan menulis gagasannya. Ajak {panggilan} membuat buku cerita mini."
    A "Literasi", "BSB", "{panggilan} menyimak dengan penuh perhatian, memahami pesan tersirat, dan berkomunikasi sangat baik dalam kerja kelompok. Terus tumbuhkan kecintaan membaca bersama keluarga."
    A "Matematika", "BB", "{panggilan} belum mengenal lambang bilangan 1 sampai 5 dan belum dapat membandingkan benda banyak atau sedikit. Latih {panggilan} menghitung sendok atau buah saat makan di rumah."
    A "Matematika", "BB", "Di {sekolah}, {panggilan} masih memerlukan bantuan penuh untuk mengenal bentuk geometri dasar dan mengelompokkan warna benda. Ajak {panggilan} memilah mainan berdasarkan warna."
    A "Matematika", "BB", "{panggilan} belum memahami konsep pola berulang dan perbedaan ukuran besar kecil di sekitarnya. Gunakan kegiatan melipat baju atau menyusun piring sebagai sarana bermain angka."
    A "Matematika", "MB", "{panggilan} sudah mulai mengenal angka 1 sampai 5 dan mengelompokkan benda menurut warna atau bentuk dengan bimbingan guru. Terus latih berhitung benda nyata di sekitar rumah."
    A "Matematika", "MB", "Di {sekolah}, {panggilan} mulai mengenali pola sederhana dua warna dan membandingkan benda panjang dan pendek. Ajak {panggilan} menebak pola susunan benda saat bermain."
    A "Matematika", "MB", "{panggilan} mulai memahami konsep waktu sederhana seperti pagi, siang, dan malam dalam kegiatan harian. Sebutkan urutan kegiatan sehari-hari agar pemahaman waktu makin kuat."
End Sub

Private Sub Bagian6()
    A "Matematika", "BSH", "{panggilan} sudah mulai mengenal angka 1 sampai 10 dengan baik, mengenali pola, serta mampu mengklasifikasi benda berdasar ukuran. Ajak {panggilan} menghitung jumlah langkah atau belanjaan."
    A "Matematika", "BSH", "Di {sekolah}, {panggilan} mampu mengukur benda secara sederhana, membandingkan jumlah, dan membaca gambar grafik sederhana. Latih {panggilan} mencocokkan angka dengan jumlah benda."
    A "Matematika", "BSH", "{panggilan} mengenali berbagai bentuk geometri di lingkungan sekitar dan memahami konsep urutan waktu dengan tepat. Beri permainan puzzle angka dan bentuk di rumah."
    A "Matematika", "BSB", "{panggilan} sudah menguasai bilangan 1 sampai 10 bahkan lebih, mahir menyusun pola rumit, dan tepat mengukur perbandingan benda. Beri tantangan permainan berhitung sederhana di rumah."
    A "Matematika", "BSB", "Di {sekolah}, {panggilan} cepat mengklasifikasi objek berdasarkan dua ciri sekaligus dan menjelaskan hasil pengamatannya dengan logis. Libatkan {panggilan} menakar bahan saat memasak."
    A "Matematika", "BSB", "{panggilan} menunjukkan kepekaan bilangan dan kesadaran waktu yang sangat baik dalam memecahkan tantangan bermain. Terus asah logika matematika {panggilan} lewat permainan seru."
    A "Sains", "BB", "{panggilan} belum menunjukkan rasa ingin tahu terhadap fenomena alam sederhana dan masih ragu menyentuh bahan eksplorasi. Ajak {panggilan} mengamati tanaman dan hewan kecil di halaman rumah."
    A "Sains", "BB", "Di {sekolah}, {panggilan} belum memahami hubungan sebab akibat sederhana seperti benda tenggelam atau terapung. Lakukan permainan air sederhana saat mandi untuk mengenalkan sifat benda."
    A "Sains", "BB", "{panggilan} masih memerlukan arahan penuh saat mencoba percobaan sederhana dan belum berani menebak hasil pengamatan. Pancing rasa ingin tahu {panggilan} dengan pertanyaan ringan."
    A "Sains", "MB", "{panggilan} mulai tertarik mengamati perubahan benda di sekitar dan mencoba percobaan sederhana bersama guru. Ajak {panggilan} menyiram tanaman dan melihat pertumbuhannya di rumah."
    A "Sains", "MB", "Di {sekolah}, {panggilan} mulai mengenal hubungan sebab akibat seperti es yang mencair saat terkena hangat dengan bimbingan. Lakukan percobaan membuat es atau mencampur warna di rumah."
    A "Sains", "MB", "{panggilan} mulai berani menyebutkan hasil pengamatan sederhananya terhadap benda alam di lingkungan sekolah. Dukung keingintahuan {panggilan} dengan menjawab pertanyaannya secara sabar."
    A "Sains", "BSH", "{panggilan} sudah mengetahui perubahan wujud yang terjadi pada air jika dimasukkan ke dalam kulkas dan menjelaskan sebab akibatnya. Ajak {panggilan} mengamati proses memasak di dapur."
    A "Sains", "BSH", "Di {sekolah}, {panggilan} antusias mengeksplorasi gejala alam dan mencoba strategi sederhana untuk memecahkan masalah bermain. Fasilitasi percobaan aman dari bahan dapur di rumah."
    A "Sains", "BSH", "{panggilan} mampu mengamati, membandingkan, dan menceritakan perubahan benda alam secara runtut kepada teman. Bacakan buku pengetahuan alam bergambar untuk memperluas wawasannya."
    A "Sains", "BSB", "{panggilan} sangat kritis mengamati perubahan wujud benda dan hukum alam sederhana serta aktif mencari penjelasan dari percobaan. Ajak {panggilan} membuat proyek menanam biji di rumah."
    A "Sains", "BSB", "Di {sekolah}, {panggilan} merancang percobaan kecil dengan rasa ingin tahu tinggi dan menemukan solusi kreatif atas kendala yang ditemui. Dukung eksplorasi ilmiah {panggilan} setiap hari."
    A "Sains", "BSB", "{panggilan} mampu menjelaskan hubungan sebab akibat pada fenomena sehari-hari dengan bahasa yang jelas dan tepat. Beri ruang bagi {panggilan} bertanya dan bereksperimen secara aman."
End Sub

Private Sub Bagian7()
    A "Teknologi", "BB", "{panggilan} belum mengenal fungsi benda buatan manusia di sekitarnya dan masih perlu diawasi penuh saat memakai alat sederhana. Kenalkan fungsi sendok, gunting tumpul, dan alat rumah tangga."
    A "Teknologi", "BB", "Di {sekolah}, {panggilan} belum memahami cara menggunakan benda atau alat mainan secara aman dan bertanggung jawab. Bimbing {panggilan} merapikan alat setelah selesai digunakan."
    A "Teknologi", "BB", "{panggilan} masih memerlukan bantuan penuh untuk mengoperasikan alat bantu belajar sederhana di kelas. Beri contoh penggunaan peralatan sehari-hari yang aman di rumah."
    A "Teknologi", "MB", "{panggilan} mulai mengenal berbagai macam benda buatan manusia serta belajar menggunakannya dengan aman di bawah pengawasan guru. Ajak {panggilan} mengenal alat transportasi di jalan."
    A "Teknologi", "MB", "Di {sekolah}, {panggilan} mulai memahami fungsi alat tulis, gunting, dan alat makan serta mulai berhati-hati saat memakainya. Ingatkan selalu aturan keselamatan saat memakai peralatan."
    A "Teknologi", "MB", "{panggilan} mulai tertarik mengetahui cara kerja benda sederhana di kelas seperti timbangan atau kaca pembesar. Beri kesempatan {panggilan} mencoba alat ukur sederhana di rumah."
    A "Teknologi", "BSH", "{panggilan} mulai mengetahui macam alat transportasi beserta fungsinya serta memahami cara menggunakan benda di sekitar secara aman. Ajak {panggilan} mengamati manfaat alat di rumah."
    A "Teknologi", "BSH", "Di {sekolah}, {panggilan} menggunakan gunting, lem, dan alat bantu belajar dengan hati-hati serta mengembalikannya ke tempat semula. Latih sikap bertanggung jawab menjaga barang di rumah."
    A "Teknologi", "BSH", "{panggilan} mampu menyebutkan bentuk dan kegunaan berbagai benda teknologi sederhana dalam kehidupan sehari-hari. Diskusikan cara memakai alat elektronik secara bijak bersama keluarga."
    A "Teknologi", "BSB", "{panggilan} mengenal beragam alat transportasi dan peralatan buatan manusia beserta fungsinya serta selalu menggunakannya secara aman. Beri kesempatan {panggilan} menjelaskan manfaat alat."
    A "Teknologi", "BSB", "Di {sekolah}, {panggilan} sangat bertanggung jawab merawat peralatan belajar dan mampu mengingatkan teman agar berhati-hati memakai gunting. Terus tanamkan literasi teknologi yang sehat."
    A "Teknologi", "BSB", "{panggilan} terampil memanfaatkan berbagai alat sederhana untuk mendukung kegiatan belajarnya secara tepat dan aman. Libatkan {panggilan} dalam aktivitas rumah tangga yang aman."
    A "Rekayasa", "BB", "{panggilan} belum tertarik menyusun atau merancang bentuk dari balok dan masih memerlukan bantuan penuh untuk menyelesaikan tantangan mainan. Ajak {panggilan} menumpuk balok atau kardus di rumah."
    A "Rekayasa", "BB", "Di {sekolah}, {panggilan} mudah menyerah saat susunan mainannya roboh dan belum mencoba cara lain untuk memperbaikinya. Beri semangat agar {panggilan} mau mencoba ulang perlahan."
    A "Rekayasa", "BB", "{panggilan} belum menunjukkan gagasan saat diminta merangkai bahan lepas menjadi sebuah bentuk sederhana. Dampingi {panggilan} bermain lego atau bahan alam di rumah."
    A "Rekayasa", "MB", "{panggilan} mulai tertarik merangkai mainan balok menjadi bentuk sederhana meskipun masih membutuhkan ide dan bimbingan guru. Sediakan kotak kardus bekas untuk dirangkai di rumah."
    A "Rekayasa", "MB", "Di {sekolah}, {panggilan} mulai mau memperbaiki susunan bangunannya yang roboh saat diberi dorongan oleh guru. Puji kesabaran {panggilan} saat mencoba membangun kembali karyanya."
    A "Rekayasa", "MB", "{panggilan} mulai merencanakan bentuk yang ingin dibuat sebelum menyusun balok atau bahan alam bersama teman. Ajak {panggilan} menceritakan rencana bangunan yang ingin dibuatnya."
End Sub

Private Sub Bagian8()
    A "Rekayasa", "BSH", "{panggilan} menunjukkan rasa ingin tahu yang besar pada mainan balok dan mampu merancangnya menjadi berbagai bentuk bangunan. Dukung dengan menyediakan bahan bekas aman untuk berkarya."
    A "Rekayasa", "BSH", "Di {sekolah}, {panggilan} mampu merencanakan rancangan sederhana dan mencari solusi saat bangunannya kurang seimbang. Ajak {panggilan} membuat jembatan mainan dari stik atau kardus."
    A "Rekayasa", "BSH", "{panggilan} tekun menyelesaikan rancangan karyanya dari awal hingga selesai dan bangga menceritakannya. Beri apresiasi atas usaha dan ide pemecahan masalah {panggilan}."
    A "Rekayasa", "BSB", "{panggilan} sangat kreatif merancang mainan balok dan bahan alam menjadi berbagai bentuk rumit dengan perencanaan yang matang. Beri tantangan membangun maket rumah atau kendaraan di rumah."
    A "Rekayasa", "BSB", "Di {sekolah}, {panggilan} cepat menemukan masalah pada rancangannya dan memperbaikinya dengan ide cemerlang secara mandiri. Fasilitasi mainan konstruksi yang menantang di rumah."
    A "Rekayasa", "BSB", "{panggilan} mampu menjelaskan cara kerja hasil rancangannya kepada teman dan membantu teman menyusun bangunan yang kokoh. Terus asah daya cipta rekayasa {panggilan}."
    A "Seni", "BB", "{panggilan} belum tertarik mengikuti kegiatan mewarnai, menempel, maupun bernyanyi dan masih memerlukan bantuan penuh guru. Sediakan krayon dan kertas gambar bebas untuk bermain di rumah."
    A "Seni", "BB", "Di {sekolah}, {panggilan} masih ragu memilih warna dan belum mau mengekspresikan diri melalui gerak lagu atau karya seni. Ajak {panggilan} bernyanyi dan bertepuk tangan ceria."
    A "Seni", "BB", "{panggilan} belum menunjukkan minat mengapresiasi karya seni teman maupun mencoba bahan warna yang beragam. Beri kesempatan bereksplorasi dengan cat air aman atau daun kering di rumah."
    A "Seni", "MB", "{panggilan} mulai menikmati kegiatan mewarnai, menggunting, dan menempel meskipun hasilnya masih perlu diarahkan agar lebih rapi. Pajang hasil karya {panggilan} di dinding rumah."
    A "Seni", "MB", "Di {sekolah}, {panggilan} mulai berani memilih warna kesukaannya dan ikut bernyanyi bersama teman dengan gembira. Dukung rasa percaya diri {panggilan} dengan memuji setiap karyanya."
    A "Seni", "MB", "{panggilan} mulai mencoba mengekspresikan imajinasinya melalui gambar sederhana dan kolase bahan alam. Ajak {panggilan} menggambar pengalaman liburannya di rumah."
    A "Seni", "BSH", "{panggilan} menunjukkan kreativitas tinggi saat mewarnai dengan pilihan warna menarik serta terampil saat menempel ataupun menggunting. Sediakan bahan kerajinan sederhana di rumah."
    A "Seni", "BSH", "Di {sekolah}, {panggilan} mampu menghasilkan karya seni yang rapi, bernyanyi dengan riang, dan menghargai hasil karya temannya. Ajak {panggilan} membuat karya dari barang daur ulang."
    A "Seni", "BSH", "{panggilan} mengekspresikan imajinasi dan perasaannya dengan bebas melalui gambar, gerak tari, dan kolase yang indah. Beri pujian tulus atas setiap ide artistik {panggilan}."
    A "Seni", "BSB", "{panggilan} sangat kreatif memadukan beragam warna menarik dalam mewarnai, menggunting, dan menempel sehingga menghasilkan karya yang memukau. Fasilitasi bakat seni {panggilan} secara rutin."
    A "Seni", "BSB", "Di {sekolah}, {panggilan} percaya diri tampil menyanyi dan menari serta selalu mengapresiasi keindahan karya seni teman-temannya. Ajak {panggilan} mengikuti kegiatan seni kreatif."
    A "Seni", "BSB", "{panggilan} mampu berkarya dengan detail yang kaya, penuh imajinasi, dan menceritakan makna karyanya dengan antusias. Terus dukung ekspresi seni {panggilan} di rumah."
End Sub

Private Sub Bagian9()
    A "DPL Keimanan", "BB", "Dalam kegiatan {projek}, {panggilan} masih perlu dibimbing penuh untuk berdoa sebelum mulai dan belum terbiasa bersikap santun kepada teman. Biasakan berdoa bersama sebelum beraktivitas."
    A "DPL Keimanan", "BB", "Pada kegiatan {projek}, {panggilan} belum menunjukkan kepedulian merawat ciptaan Tuhan dan masih perlu diarahkan untuk bersikap ramah. Ajak {panggilan} menyayangi tanaman di rumah."
    A "DPL Keimanan", "MB", "Dalam kegiatan {projek}, {panggilan} mulai antusias memulai kegiatan diawali dengan doa dan belajar menyayangi teman-temannya dengan arahan guru. Dampingi {panggilan} menjaga adab sehari-hari."
    A "DPL Keimanan", "MB", "Pada kegiatan {projek}, {panggilan} mulai menunjukkan rasa syukur dan sikap jujur dalam berkarya bersama kelompok. Beri pujian setiap kali {panggilan} berdoa dan bersikap baik."
    A "DPL Keimanan", "BSH", "Dalam kegiatan {projek}, {panggilan} menunjukkan sikap antusias memulai kegiatan diawali dengan doa dan sangat menyayangi teman-temannya. Pertahankan akhlak mulia ini dalam kegiatan di rumah."
    A "DPL Keimanan", "BSH", "Pada kegiatan {projek}, {panggilan} mengamalkan nilai doa, kesantunan, dan kepedulian terhadap lingkungan sekitar dengan baik. Ajak {panggilan} bersyukur setiap hari."
    A "DPL Keimanan", "BSB", "Dalam kegiatan {projek}, {panggilan} menjadi teladan dalam memulai kegiatan dengan doa khusyuk, berakhlak mulia, dan menjaga kerukunan bersama teman. Terus pupuk keteladanan ini."
    A "DPL Keimanan", "BSB", "Pada kegiatan {projek}, {panggilan} konsisten menunjukkan keimanan, kasih sayang kepada sesama, dan rasa syukur atas lingkungan ciptaan Tuhan. Libatkan dalam kegiatan sosial keluarga."
    A "DPL Kewargaan", "BB", "Dalam kegiatan {projek}, {panggilan} belum terbiasa menaati aturan bergiliran dan masih perlu dibimbing untuk tertib mengerjakan tugasnya. Latih {panggilan} antre saat bermain di rumah."
    A "DPL Kewargaan", "BB", "Pada kegiatan {projek}, {panggilan} belum menunjukkan kepedulian terhadap kebersihan lingkungan kelas dan keberagaman teman. Beri contoh menjaga kebersihan lingkungan sekitar."
    A "DPL Kewargaan", "MB", "Dalam kegiatan {projek}, {panggilan} mulai belajar tertib saat mengerjakan tugas dan mulai mau mengantre giliran menggunakan mainan. Ingatkan dengan lembut pentingnya menaati aturan bersama."
    A "DPL Kewargaan", "MB", "Pada kegiatan {projek}, {panggilan} mulai mengenal identitas budayanya serta menghargai perbedaan teman di kelas. Ajak {panggilan} mengenal kebiasaan baik bermasyarakat di lingkungan rumah."
    A "DPL Kewargaan", "BSH", "Dalam kegiatan {projek}, {panggilan} mulai tertib saat mengerjakan tugas-tugasnya dan sabar mengantre giliran saat menggunakan mainan bersama teman. Terus biasakan sikap tertib di rumah."
    A "DPL Kewargaan", "BSH", "Pada kegiatan {projek}, {panggilan} menghargai keberagaman, menjaga harmoni kelas, serta peduli merawat kebersihan lingkungan belajar. Ajak {panggilan} bekerja bakti ringan bersama keluarga."
    A "DPL Kewargaan", "BSB", "Dalam kegiatan {projek}, {panggilan} selalu tertib menyelesaikan tugas, disiplin mengantre giliran, dan mengingatkan teman menaati aturan bersama. Apresiasi sikap warga yang baik ini."
    A "DPL Kewargaan", "BSB", "Pada kegiatan {projek}, {panggilan} bangga dengan budayanya, sangat menghargai perbedaan teman, dan aktif menjaga kelestarian lingkungan sekitar. Beri ruang peran sosial di rumah."
    A "DPL Penalaran Kritis", "BB", "Dalam kegiatan {projek}, {panggilan} belum menunjukkan rasa ingin tahu yang aktif dan masih perlu dipancing untuk bertanya atau mencoba sendiri. Ajak {panggilan} mengamati benda di rumah."
    A "DPL Penalaran Kritis", "BB", "Pada kegiatan {projek}, {panggilan} masih memerlukan bantuan penuh dalam memecahkan masalah sederhana saat berkegiatan. Dampingi {panggilan} mencari jalan keluar secara bertahap."
End Sub

Private Sub Bagian10()
    A "DPL Penalaran Kritis", "MB", "Dalam kegiatan {projek}, {panggilan} mulai menunjukkan rasa ingin tahu dan berani mencoba mencari tahu jawaban dengan bimbingan guru. Jawab pertanyaan {panggilan} dengan bahasa sederhana."
    A "DPL Penalaran Kritis", "MB", "Pada kegiatan {projek}, {panggilan} mulai memanfaatkan kemampuan berhitung dan pengamatan sederhana untuk menyelesaikan tugasnya. Latih kebiasaan bertanya mengapa dan bagaimana di rumah."
    A "DPL Penalaran Kritis", "BSH", "Dalam kegiatan {projek}, rasa ingin tahu {panggilan} sangat tinggi; ia sering kali bertanya bagaimana cara untuk mencoba mencari tahu sendiri. Dukung rasa penasaran positifnya di rumah."
    A "DPL Penalaran Kritis", "BSH", "Pada kegiatan {projek}, {panggilan} mampu berpikir logis, menganalisis kendala sederhana, serta memanfaatkan literasi dan numerasi untuk menyelesaikannya. Beri teka-teki ringan di rumah."
    A "DPL Penalaran Kritis", "BSB", "Dalam kegiatan {projek}, {panggilan} sangat kritis, aktif bertanya untuk mencari tahu, serta mampu menjelaskan alasan logis dari temuannya. Fasilitasi percobaan dan buku pengetahuan di rumah."
    A "DPL Penalaran Kritis", "BSB", "Pada kegiatan {projek}, {panggilan} memecahkan permasalahan bermain secara analitis dan mandiri menggunakan kemampuan literasi serta numerasinya. Terus beri tantangan berpikir kreatif."
    A "DPL Kreativitas", "BB", "Dalam kegiatan {projek}, {panggilan} masih meniru contoh yang ada dan belum berani mencoba ide baru saat berkarya. Beri kesempatan bereksperimen bebas tanpa takut salah di rumah."
    A "DPL Kreativitas", "BB", "Pada kegiatan {projek}, {panggilan} masih ragu mencampur warna atau menyusun bahan menjadi karya miliknya sendiri. Sediakan bahan aman yang beragam untuk merangsang ide kreatifnya."
    A "DPL Kreativitas", "MB", "Dalam kegiatan {projek}, {panggilan} mulai berani mencoba ide baru dalam mencampur warna dan menyusun balok dengan sedikit arahan. Beri pujian atas setiap ide unik yang muncul."
    A "DPL Kreativitas", "MB", "Pada kegiatan {projek}, {panggilan} mulai berkarya secara produktif dan mencari cara alternatif saat bahan yang dibutuhkan terbatas. Dukung keluwesan berpikir {panggilan} di rumah."
    A "DPL Kreativitas", "BSH", "Dalam kegiatan {projek}, ide-ide {panggilan} sungguh menarik; ia tidak takut mencoba mencampur warna-warna dan menyusun balok dengan baik. Sediakan media berkarya yang bervariasi di rumah."
    A "DPL Kreativitas", "BSH", "Pada kegiatan {projek}, {panggilan} berperilaku produktif, menciptakan karya inovatif, dan merumuskan solusi unik saat menghadapi kendala. Apresiasi selalu gagasan orisinal {panggilan}."
    A "DPL Kreativitas", "BSB", "Dalam kegiatan {projek}, {panggilan} penuh gagasan cemerlang, berani bereksperimen memadukan warna dan bentuk, serta menghasilkan karya sangat inovatif. Beri ruang pamer karya di rumah."
    A "DPL Kreativitas", "BSB", "Pada kegiatan {projek}, {panggilan} selalu menemukan solusi kreatif atas permasalahan di sekitarnya dan menginspirasi teman-temannya. Terus kembangkan potensi inovasi {panggilan}."
    A "DPL Kolaborasi", "BB", "Dalam kegiatan kelompok {projek}, {panggilan} belum terbiasa berbagi alat dan mainan dengan teman serta masih memilih bermain sendiri. Ajak {panggilan} berbagi tugas kecil bersama keluarga."
    A "DPL Kolaborasi", "BB", "Pada kegiatan kelompok {projek}, {panggilan} masih memerlukan bantuan guru untuk mau bekerja sama dan bergantian alat belajar. Latih permainan bergantian secara rutin di rumah."
    A "DPL Kolaborasi", "MB", "Dalam kegiatan kelompok {projek}, {panggilan} mulai mau berbagi alat dan mainan dengan teman meskipun sesekali masih perlu diingatkan. Beri apresiasi saat {panggilan} mau menolong teman."
    A "DPL Kolaborasi", "MB", "Pada kegiatan kelompok {projek}, {panggilan} mulai terlibat bekerja sama menyelesaikan tugas kelompok bersama teman sebangkunya. Ceritakan manfaat tolong-menolong di rumah."
End Sub

Private Sub Bagian11()
    A "DPL Kolaborasi", "BSH", "Dalam kegiatan kelompok {projek}, {panggilan} mau berbagi alat dan mainan yang digunakan dengan teman dan bersedia membantunya. Libatkan {panggilan} dalam kerja sama keluarga di rumah."
    A "DPL Kolaborasi", "BSH", "Pada kegiatan kelompok {projek}, {panggilan} peduli terhadap teman, aktif bekerja sama, dan menjaga kekompakan selama kegiatan berlangsung. Pertahankan semangat gotong royong ini."
    A "DPL Kolaborasi", "BSB", "Dalam kegiatan kelompok {projek}, {panggilan} selalu sigap berbagi alat, tulus membantu teman yang kesulitan, dan menyatukan kerja sama kelompok dengan sangat baik. Apresiasi kepeduliannya."
    A "DPL Kolaborasi", "BSB", "Pada kegiatan kelompok {projek}, {panggilan} mampu mengajak seluruh teman berkolaborasi dengan harmonis hingga tugas selesai sempurna. Beri peran koordinasi dalam kegiatan keluarga."
    A "DPL Kemandirian", "BB", "Dalam kegiatan {projek}, {panggilan} masih meminta bantuan penuh saat membuka atau memakai perlengkapan kegiatan dan cepat menyerah. Beri waktu lebih agar {panggilan} mencoba sendiri."
    A "DPL Kemandirian", "BB", "Pada kegiatan {projek}, {panggilan} belum berinisiatif menyelesaikan tugasnya sendiri dan masih perlu terus didampingi guru. Latih kemandirian sederhana seperti merapikan tas di rumah."
    A "DPL Kemandirian", "MB", "Dalam kegiatan {projek}, {panggilan} mulai berusaha mencoba sendiri saat membuka atau memakai perlengkapan meskipun masih dibantu sedikit. Puji usaha gigih {panggilan} setiap hari."
    A "DPL Kemandirian", "MB", "Pada kegiatan {projek}, {panggilan} mulai menunjukkan tanggung jawab dan mau beradaptasi dengan kegiatan baru bersama kelompok. Beri tanggung jawab ringan secara bertahap di rumah."
    A "DPL Kemandirian", "BSH", "Dalam kegiatan {projek}, {panggilan} menunjukkan usaha yang gigih saat mengalami kesulitan membuka atau memasang sesuatu; ia mencoba sendiri hingga berhasil. Terus dukung kemandiriannya."
    A "DPL Kemandirian", "BSH", "Pada kegiatan {projek}, {panggilan} bertanggung jawab menyelesaikan tugasnya, berinisiatif, dan cepat beradaptasi dalam proses belajar. Beri kepercayaan mengurus perlengkapan sekolah sendiri."
    A "DPL Kemandirian", "BSB", "Dalam kegiatan {projek}, {panggilan} sangat gigih, pantang menyerah saat menemui kesulitan, dan tuntas menyelesaikan seluruh tugas secara mandiri. Apresiasi ketekunan luar biasa ini."
    A "DPL Kemandirian", "BSB", "Pada kegiatan {projek}, {panggilan} menunjukkan inisiatif tinggi, mampu beradaptasi dengan cepat, dan menjadi contoh kemandirian bagi teman. Beri tantangan tanggung jawab baru di rumah."
    A "DPL Kesehatan", "BB", "Dalam kegiatan {projek}, {panggilan} belum aktif bergerak dalam aktivitas fisik dan masih perlu diingatkan untuk menjaga kebersihan diri. Ajak {panggilan} bermain aktif di luar ruangan."
    A "DPL Kesehatan", "BB", "Pada kegiatan {projek}, {panggilan} masih memerlukan pendampingan untuk mencuci tangan dan memilih jajanan atau makanan sehat. Biasakan pola hidup bersih bersama keluarga di rumah."
    A "DPL Kesehatan", "MB", "Dalam kegiatan {projek}, {panggilan} mulai aktif mengikuti gerakan fisik di dalam ruangan dan belajar membiasakan hidup bersih. Dukung dengan kegiatan senam ringan di rumah."
    A "DPL Kesehatan", "MB", "Pada kegiatan {projek}, {panggilan} mulai memahami pentingnya menjaga kebugaran dan kebersihan lingkungan kelas setelah berkegiatan. Ingatkan selalu mencuci tangan setelah bermain."
    A "DPL Kesehatan", "BSH", "Dalam kegiatan {projek}, {panggilan} sangat aktif dan lincah mengikuti kegiatan fisik di dalam ruangan serta menjaga pola hidup bersih dan sehat. Pertahankan kebiasaan aktif ini di rumah."
    A "DPL Kesehatan", "BSH", "Pada kegiatan {projek}, {panggilan} menjaga kesehatan fisik dan mental dengan ceria serta berkontribusi positif menjaga kebersihan lingkungan kelas. Sediakan asupan bergizi seimbang di rumah."
End Sub

Private Sub Bagian12()
    A "DPL Kesehatan", "BSB", "Dalam kegiatan {projek}, {panggilan} sangat bugar, lincah dalam setiap gerakan fisik, dan disiplin menjaga kebersihan diri serta lingkungan sekitar. Ajak {panggilan} berolahraga rutin bersama keluarga."
    A "DPL Kesehatan", "BSB", "Pada kegiatan {projek}, {panggilan} menjadi penggerak hidup bersih dan sehat bagi teman-temannya dengan penuh keceriaan. Terus fasilitasi aktivitas fisik dan pola makan sehat."
    A "DPL Komunikasi", "BB", "Dalam kegiatan {projek}, {panggilan} masih malu berbicara dan belum mampu menceritakan hasil karyanya saat berkumpul bersama teman. Ajak {panggilan} bercerita santai tentang kegiatannya di rumah."
    A "DPL Komunikasi", "BB", "Pada kegiatan {projek}, {panggilan} masih perlu dibimbing untuk menyimak pembicaraan teman dan menjawab pertanyaan dengan kalimat sederhana. Dengarkan dengan sabar saat {panggilan} berbicara."
    A "DPL Komunikasi", "MB", "Dalam kegiatan {projek}, {panggilan} mulai berani bercerita dengan kalimat sederhana tentang hal yang dibuatnya saat dibantu pertanyaan guru. Beri kesempatan {panggilan} berbicara di rumah."
    A "DPL Komunikasi", "MB", "Pada kegiatan {projek}, {panggilan} mulai belajar menyimak cerita teman dan menyampaikan pendapatnya dengan sopan. Biasakan dialog dua arah yang hangat di keluarga."
    A "DPL Komunikasi", "BSH", "Dalam kegiatan {projek}, kemampuan {panggilan} dalam bercerita saat berkumpul bersama tentang apa pun yang ia buat sudah baik dengan kalimat sederhana. Terus ajak berdiskusi di rumah."
    A "DPL Komunikasi", "BSH", "Pada kegiatan {projek}, {panggilan} menyimak dengan baik, berbicara santun sesuai etika, dan mengekspresikan ide melalui lisan maupun gambar. Perkaya bahan cerita bersama keluarga."
    A "DPL Komunikasi", "BSB", "Dalam kegiatan {projek}, {panggilan} sangat percaya diri dan runtut menceritakan karya yang ia buat kepada teman serta guru dengan pilihan kata yang baik. Ajak tampil bercerita di acara keluarga."
    A "DPL Komunikasi", "BSB", "Pada kegiatan {projek}, {panggilan} berkomunikasi efektif dalam beragam situasi, aktif menyimak, dan menghargai pendapat teman secara santun. Terus asah kecakapan berbahasa {panggilan}."
    A "G7 Bangun Pagi", "BB", "{panggilan} masih sering merasa mengantuk dan memerlukan bantuan penuh orang tua untuk bangun tepat waktu.", "Biasakan tidur lebih awal dan bangunkan {panggilan} dengan sapaan lembut setiap pagi."
    A "G7 Bangun Pagi", "BB", "{panggilan} belum memiliki rutinitas bangun pagi yang teratur sehingga persiapan ke sekolah sering tergesa-gesa.", "Buat jadwal waktu tidur dan bangun yang konsisten bersama keluarga di rumah."
    A "G7 Bangun Pagi", "MB", "{panggilan} mulai mau bangun pagi dengan dibangunkan orang tua dan bersiap ke sekolah secara bertahap.", "Beri pujian setiap pagi saat {panggilan} berhasil bangun lebih cepat tanpa rewel."
    A "G7 Bangun Pagi", "MB", "{panggilan} cukup terbiasa bangun pagi meskipun sesekali masih perlu diingatkan agar segera bersiap.", "Gunakan lagu ceria atau sinar matahari pagi untuk membantu {panggilan} bangun segar."
    A "G7 Bangun Pagi", "BSH", "{panggilan} sudah terbiasa bangun pagi tepat waktu dan menyiapkan keperluannya dengan sedikit bantuan.", "Pertahankan rutinitas pagi yang menyenangkan agar semangat berangkat ke sekolah terjaga."
    A "G7 Bangun Pagi", "BSH", "{panggilan} datang ke sekolah dengan wajah segar karena sudah terbiasa bangun pagi secara teratur.", "Beri kepercayaan pada {panggilan} merapikan selimutnya sendiri setiap bangun tidur."
    A "G7 Bangun Pagi", "BSB", "{panggilan} sangat terbiasa bangun pagi sendiri dengan penuh semangat dan siap beraktivitas tanpa diingatkan.", "Apresiasi kedisiplinan {panggilan} dan jadikan teladan baik bagi lingkungan keluarga."
    A "G7 Bangun Pagi", "BSB", "{panggilan} konsisten bangun lebih awal setiap hari serta membantu menyiapkan keperluannya sendiri dengan gembira.", "Terus dukung pola istirahat teratur agar kebugaran {panggilan} tetap optimal."
End Sub

Private Sub Bagian13()
    A "G7 Taat Beribadah", "BB", "{panggilan} masih perlu diajak dan dibimbing secara langsung untuk mengikuti doa dan kegiatan ibadah harian.", "Ajak {panggilan} berdoa singkat bersama sebelum makan dan tidur setiap hari."
    A "G7 Taat Beribadah", "BB", "{panggilan} belum terbiasa menirukan gerakan dan bacaan ibadah sederhana di rumah maupun sekolah.", "Berikan keteladanan langsung beribadah bersama dengan suasana yang hangat dan menyenangkan."
    A "G7 Taat Beribadah", "MB", "{panggilan} sudah cukup terbiasa mengikuti doa dan praktik ibadah sederhana ketika diajak oleh orang tua dan guru.", "Ulangi bacaan doa harian secara rutin agar {panggilan} semakin hafal dan nyaman."
    A "G7 Taat Beribadah", "MB", "{panggilan} mulai menunjukkan ketertarikan beribadah bersama keluarga meskipun masih perlu diingatkan waktunya.", "Sediakan perlengkapan ibadah khusus anak agar {panggilan} semakin bersemangat."
    A "G7 Taat Beribadah", "BSH", "{panggilan} sudah terbiasa melaksanakan doa harian dan ibadah sederhana dengan tertib bersama guru maupun keluarga.", "Beri kesempatan {panggilan} melafalkan doa bersama sebelum makan di rumah."
    A "G7 Taat Beribadah", "BSH", "{panggilan} menjalankan pembiasaan ibadah dengan penuh kesadaran dan sikap hormat saat berdoa.", "Ceritakan kisah inspiratif tentang kebaikan dan ibadah sebelum waktu tidur."
    A "G7 Taat Beribadah", "BSB", "{panggilan} sangat terbiasa beribadah secara mandiri tepat waktu dan senang mengajak teman serta keluarga berdoa.", "Berikan peran kecil memimpin doa keluarga untuk menjaga semangat spiritualnya."
    A "G7 Taat Beribadah", "BSB", "{panggilan} menunjukkan ketaatan beribadah yang sangat baik dan konsisten dalam setiap kegiatan harian.", "Pertahankan pembiasaan ibadah bersama keluarga agar menjadi karakter yang melekat."
    A "G7 Berolahraga", "BB", "{panggilan} belum terbiasa bergerak aktif dan masih enggan mengikuti kegiatan senam atau permainan fisik.", "Ajak {panggilan} bermain bola atau jalan santai sekitar rumah selama 15 menit."
    A "G7 Berolahraga", "BB", "{panggilan} cepat merasa lelah dan masih perlu dibujuk untuk ikut berolahraga bersama teman.", "Pilih aktivitas gerak yang dikemas seperti permainan seru bersama keluarga di sore hari."
    A "G7 Berolahraga", "MB", "{panggilan} sudah cukup terbiasa mengikuti gerak senam ringan dan mulai menikmati permainan aktif bersama teman.", "Jadwalkan waktu bermain di luar ruangan secara rutin setiap akhir pekan."
    A "G7 Berolahraga", "MB", "{panggilan} mulai mau mencoba berbagai gerakan olahraga sederhana dengan dorongan guru dan orang tua.", "Beri pujian dan ikuti gerakan olahraga bersama agar {panggilan} makin antusias."
    A "G7 Berolahraga", "BSH", "{panggilan} sudah terbiasa berolahraga ringan seperti senam pagi, berlari, dan melompat dengan riang.", "Dukung kebugaran {panggilan} dengan menyediakan ruang gerak yang aman di rumah."
    A "G7 Berolahraga", "BSH", "{panggilan} mengikuti kegiatan olahraga dengan penuh energi dan menjaga keseimbangan tubuh dengan baik.", "Ajak {panggilan} bersepeda atau berenang ringan bersama keluarga secara berkala."
    A "G7 Berolahraga", "BSB", "{panggilan} sangat terbiasa berolahraga secara rutin, lincah bergerak, dan senang mengajak teman bermain aktif.", "Fasilitasi minat olahraga {panggilan} untuk mengembangkan ketangkasan fisiknya."
    A "G7 Berolahraga", "BSB", "{panggilan} konsisten menunjukkan kegemaran berolahraga dan menjaga kebugaran tubuh dengan sangat baik.", "Pertahankan kebiasaan berolahraga keluarga sebagai kegiatan rutin yang menyenangkan."
    A "G7 Makan Sehat dan Bergizi", "BB", "{panggilan} masih memilih-milih makanan dan belum terbiasa mengonsumsi sayur maupun buah secara rutin.", "Kenalkan sayur dan buah dengan tampilan menarik dan sajikan dalam porsi kecil."
    A "G7 Makan Sehat dan Bergizi", "BB", "{panggilan} masih memerlukan pendampingan penuh saat makan dan belum memahami manfaat makanan bergizi.", "Libatkan {panggilan} memilih bahan makanan sehat saat berbelanja bersama."
End Sub

Private Sub Bagian14()
    A "G7 Makan Sehat dan Bergizi", "MB", "{panggilan} sudah cukup terbiasa mencoba lauk bergizi dan mulai mau makan sayur maupun buah dengan bujukan.", "Berikan variasi menu rumahan yang sehat serta kurangi camilan tinggi gula."
    A "G7 Makan Sehat dan Bergizi", "MB", "{panggilan} mulai belajar menghabiskan bekal makanannya sendiri dengan pendampingan ringan.", "Ajak {panggilan} makan bersama keluarga di meja makan tanpa gangguan layar."
    A "G7 Makan Sehat dan Bergizi", "BSH", "{panggilan} sudah terbiasa menyantap makanan sehat dan bergizi seimbang serta menghabiskan porsinya dengan baik.", "Terus sediakan bekal makanan bergizi yang bervariasi setiap hari ke sekolah."
    A "G7 Makan Sehat dan Bergizi", "BSH", "{panggilan} memahami pentingnya sayur, buah, dan air putih untuk menjaga kekuatan dan kesehatan tubuh.", "Beri apresiasi saat {panggilan} mencuci tangan sebelum makan dan makan dengan rapi."
    A "G7 Makan Sehat dan Bergizi", "BSB", "{panggilan} sangat terbiasa memilih makanan sehat bergizi, makan mandiri dengan rapi, dan menyukai beragam sayur serta buah.", "Libatkan {panggilan} membantu menyiapkan menu sehat sederhana di dapur rumah."
    A "G7 Makan Sehat dan Bergizi", "BSB", "{panggilan} konsisten menerapkan pola makan sehat dan memberi contoh baik kepada teman saat makan bersama.", "Pertahankan kebiasaan makan bergizi dan minum air putih cukup setiap hari."
    A "G7 Gemar Belajar", "BB", "{panggilan} belum menunjukkan minat pada buku cerita atau permainan edukatif dan perlu didampingi penuh.", "Sediakan sudut baca nyaman dan bacakan cerita pendek yang menarik setiap hari."
    A "G7 Gemar Belajar", "BB", "{panggilan} mudah teralihkan perhatiannya saat belajar sambil bermain dan belum aktif bertanya.", "Ajak {panggilan} bermain eksplorasi sesuai minatnya agar rasa ingin tahu tumbuh."
    A "G7 Gemar Belajar", "MB", "{panggilan} sudah cukup terbiasa membuka buku bergambar dan mengikuti kegiatan belajar dengan arahan guru.", "Beri kebebasan {panggilan} memilih buku atau tema permainan edukatif di rumah."
    A "G7 Gemar Belajar", "MB", "{panggilan} mulai tertarik mendengarkan penjelasan baru dan mencoba permainan angka atau huruf.", "Dampingi {panggilan} mengeksplorasi hal baru di lingkungan sekitar sambil bercerita."
    A "G7 Gemar Belajar", "BSH", "{panggilan} sudah terbiasa belajar dengan gembira, rajin menyimak cerita, dan aktif bertanya hal baru.", "Sediakan beragam buku bergambar dan bahan eksperimen sederhana di rumah."
    A "G7 Gemar Belajar", "BSH", "{panggilan} menunjukkan semangat belajar yang baik dan tekun menyelesaikan aktivitas bermain sambil belajar.", "Ajak {panggilan} menceritakan hal menarik yang dipelajarinya di sekolah setiap sore."
    A "G7 Gemar Belajar", "BSB", "{panggilan} sangat terbiasa dan antusias belajar hal baru, mencari tahu sendiri, serta berbagi pengetahuan dengan teman.", "Kunjungi perpustakaan atau taman edukasi bersama keluarga untuk memperluas wawasan."
    A "G7 Gemar Belajar", "BSB", "{panggilan} memiliki rasa ingin tahu yang luar biasa dan selalu bersemangat mengikuti setiap kegiatan belajar.", "Terus dukung minat belajar {panggilan} dengan menjawab pertanyaannya secara terbuka."
    A "G7 Aktif Bermasyarakat", "BB", "{panggilan} masih malu menyapa orang sekitar dan belum terbiasa bermain bersama teman di lingkungan baru.", "Ajak {panggilan} menyapa tetangga dan bermain di taman bersama anak sebaya."
    A "G7 Aktif Bermasyarakat", "BB", "{panggilan} masih memerlukan pendampingan saat berinteraksi sosial dan belum mau berbagi mainan.", "Berikan contoh sikap ramah, tersenyum, dan berbagi di lingkungan rumah."
    A "G7 Aktif Bermasyarakat", "MB", "{panggilan} sudah cukup terbiasa menyapa guru, teman, serta tetangga dan mulai bergabung bermain bersama.", "Libatkan {panggilan} dalam kegiatan warga yang ramah anak atau silaturahmi keluarga."
    A "G7 Aktif Bermasyarakat", "MB", "{panggilan} mulai mau berbagi alat bermain dan belajar menolong teman saat diminta.", "Beri pujian setiap kali {panggilan} bersikap ramah dan mau bekerja sama."
End Sub

Private Sub Bagian15()
    A "G7 Aktif Bermasyarakat", "BSH", "{panggilan} sudah terbiasa bersikap ramah, menyapa lingkungan sekitar, berbagi, dan bermain rukun bersama teman.", "Ajak {panggilan} ikut kegiatan berbagi makanan atau menjaga kebersihan lingkungan rumah."
    A "G7 Aktif Bermasyarakat", "BSH", "{panggilan} aktif berpartisipasi dalam kegiatan bersama dan peka terhadap kebutuhan teman di kelas.", "Pertahankan kepekaan sosial {panggilan} melalui interaksi positif dengan lingkungan."
    A "G7 Aktif Bermasyarakat", "BSB", "{panggilan} sangat terbiasa bermasyarakat, ramah kepada siapa saja, dan ringan tangan menolong teman serta orang sekitar.", "Beri kesempatan {panggilan} terlibat dalam kegiatan sosial atau gotong royong keluarga."
    A "G7 Aktif Bermasyarakat", "BSB", "{panggilan} mampu membangun suasana hangat dan mengajak teman-teman berbuat baik di lingkungan sekolah.", "Terus apresiasi dan teladankan sikap peduli sesama dalam kehidupan sehari-hari."
    A "G7 Tidur Cepat", "BB", "{panggilan} masih sering tidur larut malam sehingga tampak lelah saat mengikuti kegiatan pagi di sekolah.", "Hentikan penggunaan gawai minimal satu jam sebelum tidur dan redupkan lampu kamar."
    A "G7 Tidur Cepat", "BB", "{panggilan} belum memiliki jadwal tidur teratur dan masih sulit diajak beristirahat pada malam hari.", "Buat rutinitas menenangkan sebelum tidur seperti mencuci kaki, berdoa, dan membaca dongeng."
    A "G7 Tidur Cepat", "MB", "{panggilan} sudah cukup terbiasa tidur lebih awal meskipun sesekali masih perlu dibujuk dan ditemani orang tua.", "Konsisten memulai persiapan tidur pada jam yang sama setiap malam."
    A "G7 Tidur Cepat", "MB", "{panggilan} mulai mau beristirahat tepat waktu setelah melakukan rutinitas sederhana sebelum tidur.", "Pastikan suasana kamar nyaman dan tenang agar {panggilan} mudah terlelap."
    A "G7 Tidur Cepat", "BSH", "{panggilan} sudah terbiasa tidur cepat tepat waktu setiap malam sehingga bangun dengan tubuh yang segar.", "Pertahankan jadwal tidur konsisten termasuk pada akhir pekan agar ritme tubuh terjaga."
    A "G7 Tidur Cepat", "BSH", "{panggilan} mengikuti rutinitas sebelum tidur dengan tertib dan tidur cukup setiap hari.", "Teruskan kebiasaan berdoa dan bercerita singkat yang menenangkan sebelum tidur."
    A "G7 Tidur Cepat", "BSB", "{panggilan} sangat terbiasa tidur cepat secara mandiri sesuai jadwal dan selalu tampak bugar sepanjang hari.", "Apresiasi kedisiplinan {panggilan} menjaga waktu istirahat malamnya secara teratur."
    A "G7 Tidur Cepat", "BSB", "{panggilan} konsisten beristirahat tepat waktu tanpa perlu diingatkan dan bangun pagi penuh keceriaan.", "Pertahankan pola hidup teratur di rumah agar tumbuh kembang {panggilan} tetap optimal."
End Sub

Public Sub MuatBawaan()
    gN = 0
    Bagian1
    Bagian2
    Bagian3
    Bagian4
    Bagian5
    Bagian6
    Bagian7
    Bagian8
    Bagian9
    Bagian10
    Bagian11
    Bagian12
    Bagian13
    Bagian14
    Bagian15
End Sub
