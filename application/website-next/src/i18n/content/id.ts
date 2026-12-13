import type { PortfolioText } from '../types';

const KLHK_SOURCE_ID = {
  name: 'Tutupan lahan Indonesia (KLHK)',
  provider: 'Kementerian Lingkungan Hidup dan Kehutanan (KLHK)',
};

const id: PortfolioText = {
  profile: {
    role: 'Remote Sensing Data Scientist',
    location: 'Groningen, Belanda',
    summary:
      'Saya mengolah citra satelit menjadi peta dan wawasan, dengan fokus pada biomassa hutan dan agroforestri, tutupan lahan, lamun, dan bahaya banjir.',
    about: [
      'Saya adalah remote sensing data scientist di Space4Good, mengerjakan estimasi biomassa dari data satelit. Saya menempuh studi Kartografi dan Penginderaan Jauh di Universitas Gadjah Mada, Indonesia, dan kini tinggal di Belanda.',
      'Saya bekerja dengan Python, Google Earth Engine, GDAL, deep learning, dan perangkat pemetaan web modern. Saya membagikan apa yang saya pelajari melalui kode open-source, aplikasi web geospasial, dan tutorial di kanal YouTube saya.',
    ],
    skills: [
      'Penginderaan jauh',
      'GeoAI',
      'Google Earth Engine',
      'Python',
      'Deep learning',
      'GDAL',
      'TypeScript',
      'React',
      'Next.js',
      'Docker',
      'CI/CD',
      'Biomassa dan karbon',
    ],
  },
  klhkClasses: [
    'Hutan lahan kering primer',
    'Hutan lahan kering sekunder',
    'Hutan mangrove primer',
    'Hutan rawa primer',
    'Hutan tanaman',
    'Semak belukar',
    'Perkebunan',
    'Permukiman',
    'Tanah terbuka',
    'Savana/padang rumput',
    'Tubuh air',
    'Hutan mangrove sekunder',
    'Hutan rawa sekunder',
    'Semak belukar rawa',
    'Pertanian lahan kering',
    'Pertanian lahan kering campur semak',
    'Sawah',
    'Tambak',
    'Pelabuhan udara/laut',
    'Transmigrasi',
    'Pertambangan',
    'Rawa',
  ],
  projects: {
    'meta-crown-delineation': {
      title: 'Delineasi Tajuk Pohon dari Meta Canopy Height',
      description:
        'Notebook yang mendelineasi tajuk dan puncak pohon individu di area mana pun dari peta tinggi kanopi global 1 m milik Meta dengan marker-controlled watershed.',
      tags: ['Python', 'Tinggi kanopi', 'Tajuk pohon'],
      about: [
        'Notebook Jupyter yang menemukan pohon individu di area kajian mana pun: notebook ini mendelineasi setiap tajuk pohon dan menandai puncak pohonnya dari peta tinggi kanopi global Meta, dengan marker-controlled watershed.',
        'Notebook ini berjalan di laptop tanpa kredensial. Tile tinggi kanopi dibaca melalui HTTPS publik, lalu notebook memetakan tajuk dan pohon serta membuat grafik distribusi tinggi pohon dan luas tajuk.',
      ],
      method: [
        'Muat area kajian dan temukan tile Meta canopy height yang mencakupnya.',
        'Gabungkan (mosaic) tile di atas area tersebut dan proyeksikan ulang ke grid UTM 1 m.',
        'Haluskan tinggi kanopi dengan filter Gaussian dan temukan puncak pohon sebagai maksimum lokal di atas 3 m.',
        'Tumbuhkan tajuk dari setiap puncak pohon dengan watershed pada tinggi kanopi yang dibalik, terbatas pada piksel di atas 3 m.',
        'Buang tajuk yang lebih kecil dari 4 m², ubah tajuk menjadi poligon, dan tandai setiap pohon pada sentroid tajuknya.',
        'Petakan hasilnya dan buat histogram tinggi pohon dan luas tajuk.',
      ],
      data: [
        {
          name: 'Peta tinggi kanopi global, v2 (v1 opsional)',
          provider: 'Meta; v1 bersama World Resources Institute, di AWS Open Data',
        },
        { name: 'Peta dasar World Imagery', provider: 'Esri' },
      ],
      map: {
        title: 'Tajuk pohon berdasarkan tinggi pohon',
        caption:
          'Tajuk yang didelineasi oleh notebook di area contohnya, sekitar 24 ha Vondelpark di Amsterdam, masing-masing diwarnai menurut tinggi pohonnya dari Meta canopy height v2. Tajuk diturunkan dari tinggi kanopi hasil model dan tidak diperiksa terhadap data lapangan.',
        legendTitle: 'Tinggi pohon',
      },
    },
    'forest-fire-mapping-tutorial': {
      title: 'Pemetaan Kebakaran Hutan dengan NASA FIRMS',
      description:
        'Tutorial yang mengolah peringatan kebakaran NASA FIRMS menjadi peta kebakaran 1 km per provinsi dan kabupaten, dipadukan dengan tutupan hutan.',
      tags: ['Python', 'NASA FIRMS', 'Kebakaran hutan'],
      about: [
        'Tutorial langkah demi langkah yang mengolah peringatan kebakaran satelit NASA FIRMS menjadi peta kebakaran hutan untuk kumpulan provinsi mana pun. Tutorial ini berjalan di Docker di komputer Anda sendiri, dan satu-satunya kredensial yang diperlukan adalah FIRMS MAP_KEY gratis.',
        'Contohnya mencakup Kalimantan Tengah dari Agustus hingga Oktober 2026: peringatan kebakaran dihitung pada grid sekitar 1 km, dibandingkan dengan tipe hutan, dan diringkas per kabupaten.',
      ],
      method: [
        'Baca provinsi di area kajian dari GADM.',
        'Unduh peringatan near real-time FIRMS dari VIIRS (S-NPP, NOAA-20, NOAA-21) dan MODIS per provinsi dalam jendela 5 hari, lalu potong sesuai batas tiap provinsi.',
        'Hitung peringatan per sel 0,009° (sekitar 1 km), dengan laut dan perairan di-mask menggunakan ESA WorldCover.',
        'Secara opsional, tambahkan tutupan lahan Forest Typology 2020, komposit radar Sentinel-1, dan riwayat air permukaan.',
        'Di notebook, petakan peringatan, tipe hutan, dan jumlah kebakaran, lalu ringkas peringatan per kabupaten dan per kelas tutupan lahan.',
      ],
      data: [
        { name: 'FIRMS active fire alerts', provider: 'NASA' },
        { name: 'Batas administrasi GADM 4.1', provider: 'GADM' },
        { name: 'WorldCover 2021', provider: 'Badan Antariksa Eropa' },
        { name: 'Forest Typology 2020', provider: 'Source Cooperative' },
      ],
      map: {
        title: 'Peringatan kebakaran per sel 1 km',
        caption:
          'Peringatan kebakaran NASA FIRMS yang dihitung per sel sekitar 1 km di Kalimantan Tengah, 1 Agustus hingga 31 Oktober 2026. Sebuah peringatan adalah deteksi satelit atas anomali panas, bukan kebakaran atau area terbakar yang terkonfirmasi.',
        legendTitle: 'Peringatan per sel',
        legendMax: '100 atau lebih',
      },
    },
    'indonesia-biomass': {
      title: 'Tutupan Lahan dan Biomassa Indonesia',
      description:
        'Aplikasi untuk memvisualisasikan dan menganalisis peta tutupan lahan dan biomassa di atas permukaan tanah Indonesia.',
      tags: ['Next.js', 'Earth Engine', 'Biomassa'],
      about: [
        'Aplikasi web untuk menjelajahi peta tutupan lahan resmi Indonesia tahun 2000, 2011, 2016, 2019 dan 2021, beserta biomassa di atas permukaan tanah yang tersirat darinya.',
        'Klik sebuah lokasi untuk membaca kelas dan biomassanya, atau unggah shapefile, KML, atau GeoJSON untuk membuat grafik luas tutupan lahan di area Anda dari waktu ke waktu.',
      ],
      method: [
        'Muat peta tutupan lahan KLHK untuk tahun yang dipilih dari koleksi aset Earth Engine.',
        'Beri setiap kelas tutupan lahan nilai rata-rata biomassa di atas permukaan tanah dari tabel acuan.',
        'Sajikan kedua peta sebagai tile Earth Engine ke peta web MapLibre.',
        'Untuk area yang diunggah, jumlahkan luas setiap kelas per tahun di Earth Engine dan tampilkan dalam grafik.',
      ],
      data: [
        KLHK_SOURCE_ID,
        {
          name: 'Rata-rata biomassa di atas permukaan tanah per kelas tutupan lahan',
          provider: 'Tabel acuan di dalam aplikasi',
        },
      ],
      map: {
        title: 'Biomassa di atas permukaan tanah 2021',
        caption:
          'Biomassa di atas permukaan tanah tahun 2021, dipetakan dengan memberi setiap kelas tutupan lahan KLHK nilai rata-rata biomassanya dari tabel acuan aplikasi. Peta ini menunjukkan rata-rata per kelas, bukan biomassa yang diestimasi per piksel.',
        legendTitle: 'AGB (ton C/ha)',
      },
    },
    'landcover-analysis': {
      title: 'Analisis Tutupan Lahan Dunia',
      description: 'Aplikasi untuk memvisualisasikan dan menganalisis peta tutupan lahan dunia.',
      tags: ['Next.js', 'Earth Engine', 'Tutupan lahan'],
      about: [
        'Aplikasi web untuk melihat peta tutupan lahan global GLC_FCS30D pada resolusi 30 m dari 1985 hingga 2022 dan mengukur perubahan tutupan lahan di area Anda sendiri.',
        'Unggah area kajian dan aplikasi akan menampilkan grafik luas setiap kelas tutupan lahan dari waktu ke waktu, yang dihitung langsung di Earth Engine.',
      ],
      method: [
        'Baca GLC_FCS30D dari katalog komunitas Earth Engine: peta lima tahunan sebelum 2000 dan peta tahunan sejak 2000.',
        'Pilih band tahun yang dipilih, gabungkan (mosaic) tile, dan beri gaya kelas dengan palet dataset.',
        'Sajikan peta sebagai tile Earth Engine ke MapLibre.',
        'Untuk area yang diunggah, jumlahkan luas setiap kelas per tahun dan tampilkan perubahannya dalam grafik.',
      ],
      data: [
        {
          name: 'Tutupan lahan global GLC_FCS30D, 1985 hingga 2022',
          provider: 'Liu, Zhang dan Zhao (2023), di katalog komunitas Earth Engine',
        },
      ],
      map: {
        title: 'Tutupan lahan 2022',
        caption:
          'Tutupan lahan GLC_FCS30D tahun 2022. Peta menampilkan seluruh 35 kelas dalam warna dataset; legenda mengelompokkan kelas-kelas yang berkaitan.',
        legendTitle: 'Tutupan lahan',
        legendLabels: [
          'Lahan pertanian',
          'Hutan',
          'Semak belukar',
          'Padang rumput',
          'Vegetasi jarang',
          'Lahan basah',
          'Mangrove',
          'Permukaan kedap air',
          'Lahan terbuka',
          'Air',
          'Es dan salju permanen',
        ],
      },
    },
    'world-population': {
      title: 'Penjelajah Populasi Dunia',
      description: 'Aplikasi untuk memvisualisasikan dan menganalisis peta populasi dunia.',
      tags: ['Next.js', 'Earth Engine', 'Populasi'],
      about: [
        'Aplikasi web untuk memetakan grid populasi GHS-POP dari Komisi Eropa dari 1975 hingga 2030 serta tren populasi selama periode tersebut.',
        'Unggah area kajian untuk menampilkan grafik populasinya dari waktu ke waktu.',
      ],
      method: [
        'Muat grid populasi GHS-POP R2023A untuk tahun yang dipilih dari Earth Engine.',
        'Hitung lapisan tren sebagai perubahan tahunan antara 1975 dan 2030, relatif terhadap 1975, dalam persen.',
        'Sajikan lapisan sebagai tile Earth Engine ke MapLibre.',
        'Untuk area yang diunggah, jumlahkan populasi setiap epoch dan tampilkan dalam grafik.',
      ],
      data: [
        {
          name: 'Grid populasi GHS-POP R2023A',
          provider: 'Komisi Eropa, Joint Research Centre',
        },
      ],
      map: {
        title: 'Populasi 2020',
        caption:
          'Populasi GHS-POP R2023A tahun 2020, dalam jiwa per sel 100 m (satu hektare). Epoch dataset setelah 2020 merupakan proyeksi.',
        legendTitle: 'Jiwa per hektare',
        legendMax: '100 atau lebih',
      },
    },
    'hansen-global-forest-change': {
      title: 'Hansen Global Forest Change',
      description:
        'Peta web data Hansen Global Forest Change yang disajikan dari Cloud Optimized GeoTIFF dengan tile server GDAL.',
      tags: ['TypeScript', 'GDAL', 'COG'],
      about: [
        'Peta web dan tile server untuk data Hansen Global Forest Change. Tile sumber dikonversi menjadi Cloud Optimized GeoTIFF, sehingga setiap tile peta dipotong secara langsung dengan GDAL hanya dari byte yang diperlukan.',
        'Unggah sebuah area untuk menampilkan grafik tutupan hutannya sejak 2000 dan unduh lapisannya.',
      ],
      method: [
        'Konversi tile Hansen tree cover 2000 dan loss year menjadi Cloud Optimized GeoTIFF di bucket publik, dengan indeks tile dalam GeoJSON.',
        'Untuk setiap tile peta yang diminta, temukan tile sumber yang bertampalan dengannya dan baca hanya jendela tersebut melalui HTTP dengan GDAL.',
        'Mask tutupan pohon dengan kehilangan hingga tahun yang dipilih, warnai hasilnya dengan gdaldem, dan kembalikan sebagai tile WebP.',
        'Untuk area yang diunggah, hitung piksel hutan (tutupan pohon minimal 80 %) per tahun dan tampilkan luas hutan dalam grafik.',
      ],
      data: [
        {
          name: 'Global Forest Change',
          provider: 'Hansen, Potapov, Moore, Hancher dkk., University of Maryland',
        },
      ],
      map: {
        title: 'Tahun kehilangan hutan',
        caption:
          'Tahun kehilangan tutupan pohon di Kalimantan bagian selatan dan tengah (110° hingga 116° BT, 3,5° LS hingga 1° LU), dibaca dari COG proyek ini pada resolusi sekitar 55 m.',
        legendTitle: 'Tahun kehilangan',
        legendMax: 'Terbaru',
      },
    },
    'deep-learning-lc-unet': {
      title: 'Klasifikasi Tutupan Lahan dengan U-Net',
      description: 'Notebook deep learning yang mengklasifikasikan tutupan lahan dari citra satelit.',
      tags: ['Python', 'Deep learning', 'U-Net'],
      about: [
        'Dua notebook yang melatih U-Net, sebuah convolutional neural network untuk segmentasi citra, guna mengklasifikasikan tutupan lahan dari citra Landsat tahun 2023 di Kerinci, Jambi, Sumatra.',
        'Label berasal dari peta tutupan lahan Kementerian Lingkungan Hidup dan Kehutanan (KLHK), sehingga model belajar mereproduksi kelas-kelasnya dari citra.',
      ],
      method: [
        'Petakan ulang 22 kode tutupan lahan KLHK menjadi nilai 1 hingga 22.',
        'Buat komposit warna semu dari band Landsat 5, 6 dan 7 (inframerah dekat dan dua band inframerah gelombang pendek).',
        'Ambil sampel 20 patch acak berukuran 128 × 128 piksel per kelas dari citra dan label.',
        'Bagi patch dengan rasio 80/20 dan lakukan augmentasi pada patch latih dengan pembalikan (flip) dan rotasi.',
        'Latih U-Net 4 level dengan Adam dan categorical cross-entropy, dengan penghentian dini ketika validation loss berhenti membaik.',
        'Evaluasi dengan confusion matrix, lalu prediksi seluruh scene dan simpan sebagai GeoTIFF.',
      ],
      data: [
        {
          name: 'Komposit Landsat Kerinci, 2023',
          provider: 'USGS dan NASA Landsat, komposit dibuat oleh penulis',
        },
        KLHK_SOURCE_ID,
      ],
      map: {
        title: 'Tutupan lahan hasil prediksi',
        caption:
          'Tutupan lahan yang diprediksi oleh U-Net untuk scene Kerinci. Ini adalah keluaran model yang dilatih dengan tutupan lahan KLHK; notebook hanya melaporkan akurasi pada patch yang disisihkan (held-out).',
        legendTitle: 'Tutupan lahan (kelas KLHK)',
      },
    },
    'forest-classification-gedi': {
      title: 'Klasifikasi Hutan dengan GEDI',
      description:
        'Notebook yang memetakan hutan primer dan sekunder dari sampel lidar GEDI, Landsat dan radar dengan Random Forest.',
      tags: ['Python', 'GEDI', 'Random Forest'],
      about: [
        'Notebook yang memetakan hutan primer, hutan sekunder dan non-hutan di Kerinci, Sumatra, dengan menggabungkan sampel lidar GEDI dengan citra Landsat dan ALOS PALSAR.',
        'Model Random Forest terlebih dahulu memprediksi tinggi kanopi dan tutupan pohon untuk setiap piksel dari sampel GEDI, kemudian sebuah classifier memisahkan hutan primer dari hutan sekunder.',
      ],
      method: [
        'Muat titik sampel GEDI dengan tinggi kanopi dan tutupan pohon, serta citra Landsat dan PALSAR Kerinci.',
        'Hitung indeks spektral (NDMI, NBR, NBR2, NDWI, MNDWI) dan rasio radar, lalu mask area perairan, terbangun dan tidak bervegetasi.',
        'Latih regressor Random Forest pada empat prediktor terkuat untuk memetakan tinggi kanopi dan tutupan pohon.',
        'Rata-ratakan hasil prediksi pada segmen citra SLIC.',
        'Tetapkan sebagai hutan area dengan tinggi kanopi di atas 15 m dan tutupan pohon di atas 70 %.',
        'Beri label hutan primer dan sekunder dari sampel tutupan lahan KLHK, latih classifier Random Forest pada tinggi kanopi dan tutupan pohon, lalu ubah hasilnya menjadi poligon.',
      ],
      data: [
        {
          name: 'Sampel tinggi kanopi dan tutupan pohon GEDI',
          provider: 'NASA GEDI, disampel oleh penulis',
        },
        {
          name: 'Komposit Landsat Kerinci, 2023',
          provider: 'USGS dan NASA Landsat, komposit dibuat oleh penulis',
        },
        { name: 'Radar ALOS PALSAR Kerinci, 2023', provider: 'JAXA, komposit dibuat oleh penulis' },
        KLHK_SOURCE_ID,
      ],
      map: {
        title: 'Kelas hutan',
        caption:
          'Kelas hutan dari notebook di Kerinci, dirasterisasi dari keluaran yang disimpan di repositori pada resolusi sekitar 30 m. Ini adalah keluaran model tanpa penilaian akurasi independen.',
        legendTitle: 'Kelas hutan',
        legendLabels: ['Non-hutan', 'Hutan sekunder', 'Hutan primer'],
      },
    },
    'oil-palm-papua': {
      title: 'Pemetaan Kelapa Sawit di Papua',
      description:
        'Pemetaan tutupan lahan dan kelapa sawit di Papua Selatan dari komposit Landsat dengan model Random Forest dan U-Net.',
      tags: ['Python', 'Landsat', 'Deep learning'],
      about: [
        'Pipeline Python yang memetakan tutupan lahan dan perkebunan kelapa sawit di Papua Selatan dari komposit Landsat tahunan, setiap lima tahun dari 2000 hingga 2025.',
        'Model random forest mengklasifikasikan tutupan lahan, U-Net mendeteksi kelapa sawit, dan sebuah notebook menampilkan grafik lokasi hutan alam yang berubah menjadi kelapa sawit.',
      ],
      method: [
        'Tumpuk komposit tahunan GLAD Landsat dengan elevasi NASADEM dan indeks spektral.',
        'Latih random forest XGBoost pada tutupan lahan KLHK yang dipetakan ulang menjadi 10 kelas, dan prediksi tutupan lahan setiap lima tahun dari 2000 hingga 2025.',
        'Latih U-Net pada chip berukuran 128 × 128 dari band inframerah dekat dan gelombang pendek tahun 2020 untuk mendeteksi kelapa sawit.',
        'Haluskan peta dan ubah menjadi poligon, lalu simpan sebagai Cloud Optimized GeoTIFF.',
        'Tampilkan dalam grafik kapan kelapa sawit pertama kali muncul dan hutan alam yang digantikannya.',
      ],
      data: [
        { name: 'GLAD Landsat Analysis Ready Data', provider: 'University of Maryland GLAD' },
        KLHK_SOURCE_ID,
        { name: 'Elevasi NASADEM', provider: 'NASA' },
      ],
    },
    'remote-sensing-python': {
      title: 'Penginderaan Jauh dengan Python',
      description: 'Kumpulan skrip dan notebook untuk analisis penginderaan jauh dengan Python.',
      tags: ['Python', 'Notebook', 'Tutorial'],
      about: [
        'Kumpulan notebook dan job untuk penginderaan jauh dengan Python: komposit Landsat bebas awan, klasifikasi tutupan lahan dan hutan, pemetaan banjir, pemetaan kelapa sawit, sampel GEDI, dan satellite embeddings.',
        'Peta ini menampilkan notebook kelapa sawit, yang memetakan kelapa sawit dengan radar Sentinel-1 di Kalimantan Tengah dan perubahannya dari 2020 hingga 2024.',
      ],
      method: [
        'Cari scene Sentinel-1 RTC di Microsoft Planetary Computer untuk Mei hingga Agustus tahun 2020, 2022 dan 2024.',
        'Proyeksikan ulang ke grid 30 m dan ambil median per piksel untuk setiap tahun.',
        'Hitung radar vegetation index (RVI) dari band VV dan VH.',
        'Segmentasikan komposit dengan SLIC dan rata-ratakan setiap segmen.',
        'Klasifikasikan sebagai kelapa sawit di mana RVI di atas 0,675 dan VH di bawah 0,075, lalu bandingkan 2020 dengan 2024.',
      ],
      data: [
        {
          name: 'Sentinel-1 RTC',
          provider: 'Copernicus Sentinel-1, diolah oleh Microsoft Planetary Computer',
        },
      ],
      map: {
        title: 'Perubahan kelapa sawit 2020 hingga 2024',
        caption:
          'Perubahan kelapa sawit dari 2020 hingga 2024 di sebagian Kalimantan Tengah, berdasarkan aturan dua ambang batas pada radar Sentinel-1. Belum divalidasi dengan data lapangan atau data resolusi tinggi.',
        legendTitle: 'Perubahan',
        legendLabels: ['Kehilangan kelapa sawit', 'Pertambahan kelapa sawit'],
      },
    },
  },
};

export default id;
