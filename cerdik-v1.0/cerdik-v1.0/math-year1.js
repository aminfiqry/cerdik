const mathTopics = [
  {
    "topic": "Nombor Bulat hingga 100",
    "items": [
      {
        "standard": "1.5.2",
        "level": "Mudah",
        "prompt": "Apakah nombor selepas 19?",
        "answer": "20",
        "distractors": [
          "18",
          "21",
          "29"
        ],
        "explanation": "Kira satu langkah selepas 19. Kamu akan sampai pada 20.",
        "id": "M1-01",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.5.2",
        "level": "Mudah",
        "prompt": "Apakah nombor sebelum 40?",
        "answer": "39",
        "distractors": [
          "41",
          "30",
          "49"
        ],
        "explanation": "Kira satu langkah ke belakang dari 40. Kamu akan sampai pada 39.",
        "id": "M1-02",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.3.1",
        "level": "Mudah",
        "prompt": "Bagaimanakah nombor tiga puluh dua ditulis dalam angka?",
        "answer": "32",
        "distractors": [
          "23",
          "30",
          "42"
        ],
        "explanation": "Tiga puluh ialah 30. Tambah 2 menjadi 32.",
        "id": "M1-03",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "1.2.2",
        "level": "Mudah",
        "prompt": "Nombor manakah paling besar?",
        "answer": "72",
        "distractors": [
          "27",
          "67",
          "70"
        ],
        "explanation": "72 dan 70 ada 7 puluh. Antara kedua-duanya, 72 ada lebih banyak sa.",
        "id": "M1-04",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.3.1",
        "level": "Mudah",
        "prompt": "Bagaimanakah 100 ditulis dalam perkataan?",
        "answer": "seratus",
        "distractors": [
          "sepuluh",
          "sembilan puluh",
          "satu"
        ],
        "explanation": "100 dibaca seratus.",
        "id": "M1-05",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "1.4.1",
        "level": "Mudah",
        "prompt": "8 ialah gabungan 5 dan berapa?",
        "answer": "3",
        "distractors": [
          "2",
          "4",
          "5"
        ],
        "explanation": "Kira 6, 7, 8 dari 5. Ada tiga langkah.",
        "id": "M1-06",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.4.1",
        "level": "Mudah",
        "prompt": "Pasangan manakah yang membentuk 9?",
        "answer": "4 dan 5",
        "distractors": [
          "3 dan 5",
          "4 dan 4",
          "5 dan 5"
        ],
        "explanation": "4 + 5 = 9.",
        "id": "M1-07",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.6.1",
        "level": "Mudah",
        "prompt": "Apakah digit di tempat sa bagi nombor 47?",
        "answer": "7",
        "distractors": [
          "4",
          "40",
          "47"
        ],
        "explanation": "Digit di sebelah kanan menunjukkan sa. Bagi 47, digit itu ialah 7.",
        "id": "M1-08",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.6.1",
        "level": "Sederhana",
        "prompt": "Apakah nilai digit 6 dalam nombor 64?",
        "answer": "60",
        "distractors": [
          "6",
          "4",
          "40"
        ],
        "explanation": "Digit 6 berada di tempat puluh. Enam puluh bernilai 60.",
        "id": "M1-09",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.6.1",
        "level": "Sederhana",
        "prompt": "Nombor manakah mempunyai 8 puluh dan 3 sa?",
        "answer": "83",
        "distractors": [
          "38",
          "80",
          "88"
        ],
        "explanation": "8 puluh ialah 80. Tambah 3 sa menjadi 83.",
        "id": "M1-10",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.5.2",
        "level": "Sederhana",
        "prompt": "Isi tempat kosong. 24, 26, ___, 30.",
        "answer": "28",
        "distractors": [
          "27",
          "29",
          "32"
        ],
        "explanation": "Setiap nombor bertambah 2. Selepas 26 ialah 28.",
        "id": "M1-11",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.5.2",
        "level": "Sederhana",
        "prompt": "Isi tempat kosong. 75, 70, ___, 60.",
        "answer": "65",
        "distractors": [
          "69",
          "55",
          "67"
        ],
        "explanation": "Setiap nombor berkurang 5. 70 − 5 = 65.",
        "id": "M1-12",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.5.2",
        "level": "Sederhana",
        "prompt": "Isi tempat kosong. ___, 48, 58, 68.",
        "answer": "38",
        "distractors": [
          "47",
          "40",
          "78"
        ],
        "explanation": "Rangkaian naik 10 setiap kali. Satu langkah sebelum 48 ialah 38.",
        "id": "M1-13",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.6.1",
        "level": "Mencabar",
        "prompt": "Nombor saya ada 5 puluh. Digit sa saya 2 lebih daripada digit puluh. Apakah nombor saya?",
        "answer": "57",
        "distractors": [
          "52",
          "75",
          "53"
        ],
        "explanation": "Digit puluh ialah 5. Digit sa ialah 5 + 2 = 7. Nombornya 57.",
        "id": "M1-14",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.5.2",
        "level": "Mencabar",
        "prompt": "Kira lima-lima dari 35. Apakah nombor selepas 50 dalam rangkaian itu?",
        "answer": "55",
        "distractors": [
          "51",
          "60",
          "45"
        ],
        "explanation": "Rangkaiannya 35, 40, 45, 50, 55.",
        "id": "M1-15",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.8.1",
        "level": "Mencabar",
        "prompt": "Bundarkan 96 kepada puluh terdekat.",
        "answer": "100",
        "distractors": [
          "90",
          "95",
          "99"
        ],
        "explanation": "96 hanya 4 langkah dari 100 dan 6 langkah dari 90. 100 lebih dekat.",
        "id": "M1-16",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.5.2",
        "level": "Mencabar",
        "prompt": "Isi tempat kosong. 63, 59, 55, ___, 47.",
        "answer": "51",
        "distractors": [
          "54",
          "50",
          "49"
        ],
        "explanation": "Beza antara nombor berturutan ialah 4. 55 − 4 = 51 dan 51 − 4 = 47.",
        "id": "M1-17",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "1.6.1",
        "level": "Mencabar",
        "prompt": "Digit sa dan digit puluh sama. Nilai digit puluh ialah 90. Apakah nombor itu?",
        "answer": "99",
        "distractors": [
          "90",
          "89",
          "98"
        ],
        "explanation": "Nilai 90 datang daripada digit 9 di tempat puluh. Digit sa juga 9.",
        "id": "M1-18",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  },
  {
    "topic": "Operasi Asas",
    "items": [
      {
        "standard": "2.2.1",
        "level": "Mudah",
        "prompt": "3 + 4 = ?",
        "answer": "7",
        "distractors": [
          "6",
          "8",
          "9"
        ],
        "explanation": "Mula dengan 3, kemudian kira 4, 5, 6, 7.",
        "id": "M2-01",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.2.1",
        "level": "Mudah",
        "prompt": "6 + 2 = ?",
        "answer": "8",
        "distractors": [
          "7",
          "9",
          "10"
        ],
        "explanation": "Dua langkah selepas 6 ialah 7 dan 8.",
        "id": "M2-02",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.2.1",
        "level": "Mudah",
        "prompt": "5 + 5 = ?",
        "answer": "10",
        "distractors": [
          "9",
          "11",
          "15"
        ],
        "explanation": "Dua kumpulan yang masing-masing ada 5 berjumlah 10.",
        "id": "M2-03",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.2.1",
        "level": "Mudah",
        "prompt": "0 + 8 = ?",
        "answer": "8",
        "distractors": [
          "0",
          "7",
          "9"
        ],
        "explanation": "Tambah sifar tidak mengubah bilangan.",
        "id": "M2-04",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.1",
        "level": "Mudah",
        "prompt": "9 − 5 = ?",
        "answer": "4",
        "distractors": [
          "3",
          "5",
          "6"
        ],
        "explanation": "Asingkan 5 daripada 9. Ada 4 yang tinggal.",
        "id": "M2-05",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.1",
        "level": "Mudah",
        "prompt": "10 − 3 = ?",
        "answer": "7",
        "distractors": [
          "6",
          "8",
          "9"
        ],
        "explanation": "Kira tiga langkah ke belakang dari 10, iaitu 9, 8, 7.",
        "id": "M2-06",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.1",
        "level": "Mudah",
        "prompt": "7 − 7 = ?",
        "answer": "0",
        "distractors": [
          "1",
          "7",
          "14"
        ],
        "explanation": "Apabila semua 7 diambil, tiada yang tinggal.",
        "id": "M2-07",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.1",
        "level": "Mudah",
        "prompt": "8 − 0 = ?",
        "answer": "8",
        "distractors": [
          "0",
          "7",
          "9"
        ],
        "explanation": "Apabila tiada yang diambil, kesemua 8 masih ada.",
        "id": "M2-08",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.2.1",
        "level": "Sederhana",
        "prompt": "7 + 6 = ?",
        "answer": "13",
        "distractors": [
          "12",
          "14",
          "15"
        ],
        "explanation": "Pecahkan 6 kepada 3 dan 3. 7 + 3 = 10, kemudian 10 + 3 = 13.",
        "id": "M2-09",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.1",
        "level": "Sederhana",
        "prompt": "14 − 6 = ?",
        "answer": "8",
        "distractors": [
          "6",
          "7",
          "9"
        ],
        "explanation": "Tolak 4 dahulu untuk sampai ke 10. Tolak 2 lagi untuk sampai ke 8.",
        "id": "M2-10",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.2.2",
        "level": "Sederhana",
        "prompt": "24 + 13 = ?",
        "answer": "37",
        "distractors": [
          "27",
          "36",
          "47"
        ],
        "explanation": "Tambah puluh menjadi 30 dan tambah sa menjadi 7. Jumlahnya 37.",
        "id": "M2-11",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.2.2",
        "level": "Sederhana",
        "prompt": "38 + 7 = ?",
        "answer": "45",
        "distractors": [
          "41",
          "44",
          "46"
        ],
        "explanation": "Tambah 2 untuk sampai ke 40. Daripada 7, masih ada 5 untuk ditambah.",
        "id": "M2-12",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.2",
        "level": "Sederhana",
        "prompt": "56 − 24 = ?",
        "answer": "32",
        "distractors": [
          "30",
          "34",
          "42"
        ],
        "explanation": "56 − 20 = 36. Kemudian 36 − 4 = 32.",
        "id": "M2-13",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.2",
        "level": "Sederhana",
        "prompt": "41 − 8 = ?",
        "answer": "33",
        "distractors": [
          "32",
          "34",
          "39"
        ],
        "explanation": "Tolak 1 untuk sampai ke 40. Tolak baki 7. Jawapannya 33.",
        "id": "M2-14",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.4.2",
        "level": "Sederhana",
        "prompt": "Mira ada 12 pelekat. Ibu beri 6 lagi. Berapa jumlah pelekat Mira?",
        "answer": "18",
        "distractors": [
          "16",
          "17",
          "19"
        ],
        "explanation": "Pelekat bertambah. 12 + 6 = 18.",
        "id": "M2-15",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.4.2",
        "level": "Sederhana",
        "prompt": "Ada 23 buku di rak. Enam buku dipinjam. Berapa buku yang tinggal?",
        "answer": "17",
        "distractors": [
          "16",
          "18",
          "29"
        ],
        "explanation": "Buku yang dipinjam diambil dari rak. 23 − 6 = 17.",
        "id": "M2-16",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.5.1",
        "level": "Sederhana",
        "prompt": "Ada 3 pinggan. Setiap pinggan ada 4 kuih. Ayat tambah manakah yang sepadan?",
        "answer": "4 + 4 + 4 = 12",
        "distractors": [
          "3 + 3 + 3 = 9",
          "4 + 4 = 8",
          "4 + 3 = 7"
        ],
        "explanation": "Ada tiga kumpulan yang sama. Tambah 4 sebanyak tiga kali.",
        "id": "M2-17",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "2.6.2",
        "level": "Sederhana",
        "prompt": "Ada 20 guli. Ambil 5 guli setiap kali sebanyak dua kali. Ayat tolak manakah yang sepadan?",
        "answer": "20 − 5 − 5 = 10",
        "distractors": [
          "20 − 5 = 15",
          "20 − 2 − 2 = 16",
          "20 − 5 − 5 − 5 = 5"
        ],
        "explanation": "Tolak 5 untuk mendapat 15. Tolak 5 lagi untuk mendapat 10.",
        "id": "M2-18",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "2.2.2",
        "level": "Mencabar",
        "prompt": "47 + 28 = ?",
        "answer": "75",
        "distractors": [
          "65",
          "74",
          "85"
        ],
        "explanation": "47 + 20 = 67. Tambah 8 lagi. 67 + 3 = 70 dan 70 + 5 = 75.",
        "id": "M2-19",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.3.2",
        "level": "Mencabar",
        "prompt": "82 − 37 = ?",
        "answer": "45",
        "distractors": [
          "44",
          "55",
          "59"
        ],
        "explanation": "82 − 30 = 52. Kemudian 52 − 2 = 50 dan 50 − 5 = 45.",
        "id": "M2-20",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.4.2",
        "level": "Mencabar",
        "prompt": "Hana ada 45 manik. Dania ada 27 manik. Berapa lebihnya manik Hana?",
        "answer": "18",
        "distractors": [
          "17",
          "19",
          "22"
        ],
        "explanation": "Cari beza. Dari 27 ke 30 ada 3, kemudian ke 45 ada 15. 3 + 15 = 18.",
        "id": "M2-21",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.4.2",
        "level": "Mencabar",
        "prompt": "Amir beri 16 kad kepada Ravi. Kini Amir ada 38 kad. Berapa kad Amir pada mulanya?",
        "answer": "54",
        "distractors": [
          "22",
          "44",
          "56"
        ],
        "explanation": "Gabungkan kad yang tinggal dengan kad yang diberi. 38 + 16 = 54.",
        "id": "M2-22",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.4.2",
        "level": "Mencabar",
        "prompt": "Ada 34 kerusi. Dewan perlu 60 kerusi. Berapa kerusi lagi diperlukan?",
        "answer": "26",
        "distractors": [
          "24",
          "34",
          "36"
        ],
        "explanation": "Dari 34 ke 40 perlu 6. Dari 40 ke 60 perlu 20 lagi. 6 + 20 = 26.",
        "id": "M2-23",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "2.4.2",
        "level": "Mencabar",
        "prompt": "Kotak A ada 42 krayon. Kotak B ada 15 krayon kurang daripada kotak A. Berapa krayon di kotak B?",
        "answer": "27",
        "distractors": [
          "25",
          "37",
          "57"
        ],
        "explanation": "Kotak B ada kurang. 42 − 10 = 32 dan 32 − 5 = 27.",
        "id": "M2-24",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  },
  {
    "topic": "Pecahan",
    "items": [
      {
        "standard": "3.1.1",
        "level": "Mudah",
        "prompt": "Sekeping roti dibahagi kepada dua bahagian sama besar. Satu bahagian ialah …",
        "answer": "satu perdua",
        "distractors": [
          "satu perempat",
          "tiga perempat",
          "satu roti penuh"
        ],
        "explanation": "Satu daripada dua bahagian sama besar ialah satu perdua.",
        "id": "M3-01",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "3.1.1",
        "level": "Mudah",
        "prompt": "Sebiji kek dipotong kepada empat bahagian sama besar. Satu potong ialah …",
        "answer": "satu perempat",
        "distractors": [
          "satu perdua",
          "dua perempat",
          "kek penuh"
        ],
        "explanation": "Satu daripada empat bahagian sama besar ialah satu perempat, atau suku.",
        "id": "M3-02",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "3.1.1",
        "level": "Mudah",
        "prompt": "Ada empat petak sama besar. ■ ■ □ □. Apakah pecahan yang berlorek dalam perempat?",
        "answer": "dua perempat",
        "distractors": [
          "satu perempat",
          "tiga perempat",
          "empat perempat"
        ],
        "explanation": "Dua daripada empat petak berwarna hitam. Itu ialah dua perempat.",
        "id": "M3-03",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "3.1.1",
        "level": "Sederhana",
        "prompt": "Ada empat petak sama besar. □ ■ ■ ■. Apakah pecahan yang berlorek?",
        "answer": "tiga perempat",
        "distractors": [
          "satu perempat",
          "satu perdua",
          "satu penuh"
        ],
        "explanation": "Tiga daripada empat petak berwarna hitam.",
        "id": "M3-04",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "3.1.1",
        "level": "Sederhana",
        "prompt": "Lina mahu membahagi sekeping kertas kepada satu perdua setiap bahagian. Apakah caranya?",
        "answer": "Buat 2 bahagian sama besar",
        "distractors": [
          "Buat 2 bahagian berlainan saiz",
          "Buat 3 bahagian sama besar",
          "Buat 4 bahagian sama besar"
        ],
        "explanation": "Setiap satu daripada dua bahagian sama besar ialah separuh.",
        "id": "M3-05",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "3.2.1",
        "level": "Sederhana",
        "prompt": "Roti dipotong kepada empat bahagian sama besar. Dani makan satu. Apakah pecahan roti yang tinggal?",
        "answer": "tiga perempat",
        "distractors": [
          "satu perempat",
          "dua perempat",
          "satu penuh"
        ],
        "explanation": "Empat bahagian tolak satu tinggal tiga bahagian. Jadi tinggal tiga perempat.",
        "id": "M3-06",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "3.2.1",
        "level": "Mencabar",
        "prompt": "Satu pizza dipotong kepada empat bahagian sama besar. Sara makan dua bahagian. Afiq mahu tiga perempat. Berapa bahagian yang masih ada untuk Afiq?",
        "answer": "2 bahagian",
        "distractors": [
          "1 bahagian",
          "3 bahagian",
          "4 bahagian"
        ],
        "explanation": "Hanya 4 − 2 = 2 bahagian yang tinggal. Itu belum cukup untuk tiga perempat.",
        "id": "M3-07",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "3.2.1",
        "level": "Mencabar",
        "prompt": "Ibu bahagi sebiji tembikai kepada empat bahagian sama besar. Ina dan Rizal masing-masing makan satu bahagian. Apakah pecahan yang mereka makan bersama?",
        "answer": "dua perempat",
        "distractors": [
          "satu perempat",
          "tiga perempat",
          "empat perempat"
        ],
        "explanation": "Ina makan satu perempat dan Rizal juga satu perempat. Bersama-sama mereka makan dua perempat.",
        "id": "M3-08",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  },
  {
    "topic": "Wang",
    "items": [
      {
        "standard": "4.1.1",
        "level": "Mudah",
        "prompt": "Syiling manakah mempunyai nilai paling tinggi?",
        "answer": "50 sen",
        "distractors": [
          "20 sen",
          "10 sen",
          "5 sen"
        ],
        "explanation": "50 sen lebih besar daripada 20 sen, 10 sen dan 5 sen.",
        "id": "M4-01",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "4.1.1",
        "level": "Mudah",
        "prompt": "Wang kertas manakah bernilai lima ringgit?",
        "answer": "RM5",
        "distractors": [
          "RM1",
          "RM10",
          "RM20"
        ],
        "explanation": "RM ialah lambang ringgit. RM5 bermaksud lima ringgit.",
        "id": "M4-02",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "4.1.2",
        "level": "Mudah",
        "prompt": "Berapakah nilai dua syiling 10 sen?",
        "answer": "20 sen",
        "distractors": [
          "10 sen",
          "15 sen",
          "30 sen"
        ],
        "explanation": "10 sen + 10 sen = 20 sen.",
        "id": "M4-03",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "4.1.2",
        "level": "Mudah",
        "prompt": "Berapakah nilai sekeping RM5 dan sekeping RM1?",
        "answer": "RM6",
        "distractors": [
          "RM4",
          "RM5",
          "RM7"
        ],
        "explanation": "Lima ringgit tambah satu ringgit menjadi enam ringgit.",
        "id": "M4-04",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "4.1.3",
        "level": "Sederhana",
        "prompt": "Apakah cara menukar 50 sen kepada beberapa syiling dengan nilai yang sama?",
        "answer": "20 sen + 20 sen + 10 sen",
        "distractors": [
          "20 sen + 10 sen + 10 sen",
          "20 sen + 20 sen + 5 sen",
          "20 sen + 20 sen + 20 sen"
        ],
        "explanation": "20 + 20 + 10 = 50 sen.",
        "id": "M4-05",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "4.1.3",
        "level": "Sederhana",
        "prompt": "Berapa keping wang kertas RM1 sama nilainya dengan sekeping RM5?",
        "answer": "5 keping",
        "distractors": [
          "2 keping",
          "4 keping",
          "6 keping"
        ],
        "explanation": "Kira RM1 sebanyak lima kali untuk mendapat RM5.",
        "id": "M4-06",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "4.3.1",
        "level": "Sederhana",
        "prompt": "Ali bayar RM5 untuk buku berharga RM3. Berapakah baki wangnya?",
        "answer": "RM2",
        "distractors": [
          "RM1",
          "RM3",
          "RM8"
        ],
        "explanation": "Wang dibayar tolak harga buku. RM5 − RM3 = RM2.",
        "id": "M4-07",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "4.3.1",
        "level": "Sederhana",
        "prompt": "Pemadam berharga 30 sen. Nisa ada 20 sen. Berapakah wang lagi yang diperlukan?",
        "answer": "10 sen",
        "distractors": [
          "5 sen",
          "20 sen",
          "50 sen"
        ],
        "explanation": "20 sen ditambah 10 sen menjadi 30 sen.",
        "id": "M4-08",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "4.3.1",
        "level": "Mencabar",
        "prompt": "Aina ada dua syiling 20 sen dan satu syiling 10 sen. Sebatang pensel berharga 45 sen. Jika dia beri semua syiling, berapakah baki wangnya?",
        "answer": "5 sen",
        "distractors": [
          "10 sen",
          "15 sen",
          "20 sen"
        ],
        "explanation": "20 sen + 20 sen + 10 sen = 50 sen. 50 sen − 45 sen = 5 sen.",
        "id": "M4-09",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "4.3.1",
        "level": "Mencabar",
        "prompt": "Nora ada RM10. Dia mahu membeli dua buku kecil berharga RM4 setiap satu. Berapakah baki wangnya?",
        "answer": "RM2",
        "distractors": [
          "RM4",
          "RM6",
          "RM8"
        ],
        "explanation": "Dua buku berharga RM4 + RM4 = RM8. RM10 − RM8 = RM2.",
        "id": "M4-10",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  },
  {
    "topic": "Masa dan Waktu",
    "items": [
      {
        "standard": "5.1.1",
        "level": "Mudah",
        "prompt": "Pada waktu bilakah matahari biasanya terbit?",
        "answer": "Pagi",
        "distractors": [
          "Tengah hari",
          "Petang",
          "Malam"
        ],
        "explanation": "Matahari terbit pada awal pagi.",
        "id": "M5-01",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "5.1.3",
        "level": "Mudah",
        "prompt": "Apakah hari selepas Isnin?",
        "answer": "Selasa",
        "distractors": [
          "Ahad",
          "Rabu",
          "Khamis"
        ],
        "explanation": "Dalam urutan hari, Selasa datang selepas Isnin.",
        "id": "M5-02",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "5.1.3",
        "level": "Mudah",
        "prompt": "Apakah hari sebelum Ahad?",
        "answer": "Sabtu",
        "distractors": [
          "Isnin",
          "Jumaat",
          "Rabu"
        ],
        "explanation": "Dalam urutan hari, Sabtu datang sebelum Ahad.",
        "id": "M5-03",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "5.1.4",
        "level": "Mudah",
        "prompt": "Apakah bulan pertama dalam setahun?",
        "answer": "Januari",
        "distractors": [
          "Februari",
          "Mac",
          "Disember"
        ],
        "explanation": "Urutan bulan bermula dengan Januari.",
        "id": "M5-04",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "5.2.1",
        "level": "Mudah",
        "prompt": "Jarum manakah yang menunjukkan jam pada jam analog?",
        "answer": "Jarum pendek",
        "distractors": [
          "Jarum panjang",
          "Kedua-duanya",
          "Tiada jarum"
        ],
        "explanation": "Jarum pendek menunjukkan jam. Jarum panjang menunjukkan minit.",
        "id": "M5-05",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "5.2.3",
        "level": "Sederhana",
        "prompt": "Jarum pendek menunjuk 4. Jarum panjang menunjuk 12. Pukul berapakah itu?",
        "answer": "Pukul 4:00",
        "distractors": [
          "Pukul 12:00",
          "Pukul 4:30",
          "Pukul 4:15"
        ],
        "explanation": "Jarum panjang di 12 menunjukkan tepat pada jam. Jarum pendek di 4 menunjukkan pukul 4.",
        "id": "M5-06",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "5.2.3",
        "level": "Sederhana",
        "prompt": "Jarum pendek di antara 8 dan 9. Jarum panjang menunjuk 6. Pukul berapakah itu?",
        "answer": "Pukul 8:30",
        "distractors": [
          "Pukul 9:30",
          "Pukul 8:00",
          "Pukul 6:00"
        ],
        "explanation": "Jarum panjang di 6 bermaksud setengah jam telah berlalu selepas pukul 8.",
        "id": "M5-07",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "5.1.4",
        "level": "Sederhana",
        "prompt": "Apakah bulan antara Julai dengan September?",
        "answer": "Ogos",
        "distractors": [
          "Jun",
          "Oktober",
          "November"
        ],
        "explanation": "Urutannya ialah Julai, Ogos, September.",
        "id": "M5-08",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "5.3.1",
        "level": "Mencabar",
        "prompt": "Hari ini Khamis. Rina akan ke perpustakaan dua hari lagi. Hari apakah itu?",
        "answer": "Sabtu",
        "distractors": [
          "Jumaat",
          "Ahad",
          "Selasa"
        ],
        "explanation": "Satu hari selepas Khamis ialah Jumaat. Dua hari selepas Khamis ialah Sabtu.",
        "id": "M5-09",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "5.3.1",
        "level": "Mencabar",
        "prompt": "Hari ini Selasa. Hafiz bermain bola tiga hari yang lalu. Pada hari apakah dia bermain?",
        "answer": "Sabtu",
        "distractors": [
          "Ahad",
          "Jumaat",
          "Isnin"
        ],
        "explanation": "Undur dari Selasa. Isnin, Ahad, kemudian Sabtu.",
        "id": "M5-10",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  },
  {
    "topic": "Ukuran dan Sukatan",
    "items": [
      {
        "standard": "6.1.1",
        "level": "Mudah",
        "prompt": "Apakah perkataan lawan bagi panjang?",
        "answer": "Pendek",
        "distractors": [
          "Berat",
          "Penuh",
          "Tinggi"
        ],
        "explanation": "Objek yang kurang panjang disebut pendek.",
        "id": "M6-01",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "6.1.1",
        "level": "Mudah",
        "prompt": "Apakah perkataan lawan bagi berat?",
        "answer": "Ringan",
        "distractors": [
          "Tinggi",
          "Dalam",
          "Penuh"
        ],
        "explanation": "Objek yang lebih mudah diangkat kerana jisimnya kurang disebut ringan.",
        "id": "M6-02",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "6.1.1",
        "level": "Mudah",
        "prompt": "Cawan A langsung tiada air. Bagaimanakah keadaan cawan A?",
        "answer": "Kosong",
        "distractors": [
          "Penuh",
          "Separuh penuh",
          "Hampir penuh"
        ],
        "explanation": "Kosong bermaksud tiada air di dalam cawan.",
        "id": "M6-03",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "6.1.2",
        "level": "Sederhana",
        "prompt": "Sebatang pensel sama panjang dengan 5 klip kertas yang disusun hujung ke hujung. Apakah panjang pensel itu?",
        "answer": "5 klip kertas",
        "distractors": [
          "4 klip kertas",
          "6 klip kertas",
          "10 klip kertas"
        ],
        "explanation": "Klip yang sama saiz boleh menjadi unit ukuran. Pensel meliputi 5 klip.",
        "id": "M6-04",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "6.1.2",
        "level": "Sederhana",
        "prompt": "Bekas A memuatkan tiga cedok penuh air. Berapakah isi padu air dalam bekas itu?",
        "answer": "3 cedok",
        "distractors": [
          "2 cedok",
          "4 cedok",
          "6 cedok"
        ],
        "explanation": "Kita gunakan satu cedok sebagai unit. Tiga cedok penuh memberi 3 unit.",
        "id": "M6-05",
        "mapping": "Provisional — latihan pilihan jawapan mewakili sebahagian kemahiran SP"
      },
      {
        "standard": "6.1.3",
        "level": "Sederhana",
        "prompt": "Berat buku A sama dengan 7 kiub serupa. Berat buku B sama dengan 5 kiub itu. Buku manakah lebih berat?",
        "answer": "Buku A",
        "distractors": [
          "Buku B",
          "Sama berat",
          "Tidak dapat diketahui"
        ],
        "explanation": "Saiz dan berat semua kiub sama. Buku A mengimbangi lebih banyak kiub.",
        "id": "M6-06",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "6.1.3",
        "level": "Sederhana",
        "prompt": "Botol A memuatkan 4 cawan air. Botol B memuatkan 6 cawan air. Cawan yang sama digunakan. Botol manakah memuatkan lebih banyak air?",
        "answer": "Botol B",
        "distractors": [
          "Botol A",
          "Kedua-duanya sama",
          "Tidak dapat diketahui"
        ],
        "explanation": "6 cawan ialah lebih banyak daripada 4 cawan.",
        "id": "M6-07",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "6.1.3",
        "level": "Mencabar",
        "prompt": "Tali A sepanjang 9 klip kertas, B sepanjang 7 dan C sepanjang 8. Semua klip sama panjang. Tali manakah di tengah apabila disusun dari pendek ke panjang?",
        "answer": "Tali C",
        "distractors": [
          "Tali A",
          "Tali B",
          "Ketiga-tiganya sama"
        ],
        "explanation": "Susun 7, 8, 9. Urutan tali ialah B, C, A.",
        "id": "M6-08",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "6.2.1",
        "level": "Mencabar",
        "prompt": "Reben sepanjang 11 batang aiskrim. Anis potong bahagian sepanjang 4 batang. Berapakah panjang reben yang tinggal jika semua batang sama panjang?",
        "answer": "7 batang",
        "distractors": [
          "6 batang",
          "8 batang",
          "15 batang"
        ],
        "explanation": "11 unit panjang tolak 4 unit panjang tinggal 7 unit panjang.",
        "id": "M6-09",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "6.2.1",
        "level": "Mencabar",
        "prompt": "Jag memerlukan 8 cawan air untuk penuh. Siti sudah tuang 5 cawan. Berapa cawan lagi diperlukan?",
        "answer": "3 cawan",
        "distractors": [
          "2 cawan",
          "4 cawan",
          "5 cawan"
        ],
        "explanation": "Kira dari 5 ke 8. Ada 3 cawan lagi.",
        "id": "M6-10",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  },
  {
    "topic": "Ruang",
    "items": [
      {
        "standard": "7.1.1",
        "level": "Mudah",
        "prompt": "Apakah bentuk bola?",
        "answer": "Sfera",
        "distractors": [
          "Kubus",
          "Kon",
          "Silinder"
        ],
        "explanation": "Bola bulat ke semua arah. Bentuk itu ialah sfera.",
        "id": "M7-01",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.1.1",
        "level": "Mudah",
        "prompt": "Apakah bentuk tin minuman biasa?",
        "answer": "Silinder",
        "distractors": [
          "Sfera",
          "Kubus",
          "Piramid"
        ],
        "explanation": "Tin minuman mempunyai dua permukaan rata berbentuk bulatan dan satu permukaan melengkung.",
        "id": "M7-02",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.1.1",
        "level": "Mudah",
        "prompt": "Apakah bentuk dadu biasa?",
        "answer": "Kubus",
        "distractors": [
          "Kon",
          "Silinder",
          "Sfera"
        ],
        "explanation": "Dadu biasa mempunyai enam permukaan rata berbentuk segi empat sama.",
        "id": "M7-03",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.1.1",
        "level": "Mudah",
        "prompt": "Apakah bentuk topi parti yang mempunyai tapak bulat dan satu hujung runcing?",
        "answer": "Kon",
        "distractors": [
          "Silinder",
          "Kuboid",
          "Kubus"
        ],
        "explanation": "Kon mempunyai tapak bulat dan satu hujung runcing.",
        "id": "M7-04",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.2.1",
        "level": "Mudah",
        "prompt": "Apakah nama bentuk ini? △",
        "answer": "Segi tiga",
        "distractors": [
          "Bulatan",
          "Segi empat sama",
          "Segi empat tepat"
        ],
        "explanation": "Bentuk ini mempunyai tiga sisi lurus. Itu ialah segi tiga.",
        "id": "M7-05",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.2.1",
        "level": "Mudah",
        "prompt": "Apakah nama bentuk ini? ○",
        "answer": "Bulatan",
        "distractors": [
          "Segi tiga",
          "Segi empat sama",
          "Segi empat tepat"
        ],
        "explanation": "Garis bentuk ini melengkung mengelilingi pusatnya. Itu ialah bulatan.",
        "id": "M7-06",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.2.2",
        "level": "Sederhana",
        "prompt": "Berapa bucukah pada segi empat sama?",
        "answer": "4",
        "distractors": [
          "0",
          "3",
          "5"
        ],
        "explanation": "Pada setiap bucu, dua sisi bertemu. Ada empat bucu.",
        "id": "M7-07",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.2.2",
        "level": "Sederhana",
        "prompt": "Bentuk manakah mempunyai tiga bucu?",
        "answer": "Segi tiga",
        "distractors": [
          "Bulatan",
          "Segi empat sama",
          "Segi empat tepat"
        ],
        "explanation": "Tiga sisi segi tiga bertemu pada tiga bucu.",
        "id": "M7-08",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.1.2",
        "level": "Sederhana",
        "prompt": "Bentuk manakah tiada permukaan rata?",
        "answer": "Sfera",
        "distractors": [
          "Kubus",
          "Silinder",
          "Kon"
        ],
        "explanation": "Seluruh permukaan sfera melengkung.",
        "id": "M7-09",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.2.3",
        "level": "Sederhana",
        "prompt": "Apakah bentuk seterusnya? ○ △ △ ○ △ △ ___",
        "answer": "○",
        "distractors": [
          "△",
          "□",
          "▭"
        ],
        "explanation": "Kumpulan ○ △ △ berulang. Kumpulan seterusnya bermula dengan ○.",
        "id": "M7-10",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.1.3",
        "level": "Mencabar",
        "prompt": "Apakah objek seterusnya? Kubus, kon, sfera, kubus, kon, sfera, kubus, ___",
        "answer": "Kon",
        "distractors": [
          "Sfera",
          "Kubus",
          "Silinder"
        ],
        "explanation": "Kumpulan kubus, kon, sfera berulang. Selepas kubus ialah kon.",
        "id": "M7-11",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "7.1.2",
        "level": "Mencabar",
        "prompt": "Saya mempunyai dua permukaan rata berbentuk bulatan, satu permukaan melengkung dan tiada bucu. Apakah saya?",
        "answer": "Silinder",
        "distractors": [
          "Sfera",
          "Kubus",
          "Kon"
        ],
        "explanation": "Silinder mempunyai dua permukaan rata berbentuk bulatan. Kon hanya ada satu permukaan rata.",
        "id": "M7-12",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  },
  {
    "topic": "Pengurusan Data",
    "items": [
      {
        "standard": "8.2.1",
        "level": "Mudah",
        "prompt": "Pilihan buah (● = 1 murid).\nEpal ●●●\nmangga ●●\npisang ●●●●\nBerapa murid memilih epal?",
        "answer": "3 murid",
        "distractors": [
          "2 murid",
          "4 murid",
          "5 murid"
        ],
        "explanation": "Baris epal ada tiga ●. Setiap ● mewakili seorang murid.",
        "id": "M8-01",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "8.2.1",
        "level": "Mudah",
        "prompt": "Bilangan buku dibaca (● = 1 buku).\nIna ●●\nAli ●●●\nRavi ●●●●\nSiapakah membaca paling banyak buku?",
        "answer": "Ravi",
        "distractors": [
          "Ali",
          "Ina",
          "Semuanya sama"
        ],
        "explanation": "Ravi mempunyai empat ●, iaitu yang paling banyak.",
        "id": "M8-02",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "8.2.1",
        "level": "Mudah",
        "prompt": "Pilihan minuman (● = 1 murid).\nSusu ●●\nair kosong ●●●●\njus ●●●\nApakah minuman yang paling kurang dipilih?",
        "answer": "Susu",
        "distractors": [
          "Jus",
          "Air kosong",
          "Semua sama"
        ],
        "explanation": "Susu mempunyai dua ●. Itu paling sedikit.",
        "id": "M8-03",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "8.2.1",
        "level": "Sederhana",
        "prompt": "Bilangan pokok (● = 1 pokok).\nPagi ●●●\npetang ●●●\nApakah yang boleh kamu katakan?",
        "answer": "Pagi dan petang sama banyak",
        "distractors": [
          "Pagi lebih banyak",
          "Petang lebih banyak",
          "Tiada pokok pada waktu petang"
        ],
        "explanation": "Kedua-dua baris ada tiga ●, jadi bilangannya sama.",
        "id": "M8-04",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "8.2.1",
        "level": "Sederhana",
        "prompt": "Bilangan bendera (● = 1 bendera).\nMerah ●●●●\nbiru ●●\nhijau ●●\nWarna manakah sama bilangannya dengan biru?",
        "answer": "Hijau",
        "distractors": [
          "Merah",
          "Merah dan hijau",
          "Tiada warna"
        ],
        "explanation": "Biru dan hijau masing-masing ada dua ●.",
        "id": "M8-05",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "8.3.1",
        "level": "Sederhana",
        "prompt": "Bilangan kereta mainan (● = 1 kereta).\nSara ●●●●●\nMani ●●\nBerapa kereta lebihnya Sara?",
        "answer": "3 kereta",
        "distractors": [
          "2 kereta",
          "5 kereta",
          "7 kereta"
        ],
        "explanation": "Sara ada 5 dan Mani ada 2. Bezanya 5 − 2 = 3.",
        "id": "M8-06",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "8.3.1",
        "level": "Mencabar",
        "prompt": "Bilangan biji benih (● = 1 biji).\nRos ●●●\nbunga matahari ●●●●\nmelur ●●\nBerapa biji benih kesemuanya?",
        "answer": "9 biji",
        "distractors": [
          "7 biji",
          "8 biji",
          "10 biji"
        ],
        "explanation": "Jumlahkan tiga kumpulan. 3 + 4 + 2 = 9.",
        "id": "M8-07",
        "mapping": "Padanan kandungan DSKP"
      },
      {
        "standard": "8.3.1",
        "level": "Mencabar",
        "prompt": "Pilihan permainan (● = 1 murid).\nBola ●●●●●\nguli ●●\nBerapa lagi murid perlu memilih guli supaya bilangannya sama dengan bola?",
        "answer": "3 murid",
        "distractors": [
          "2 murid",
          "5 murid",
          "7 murid"
        ],
        "explanation": "Guli perlu naik dari 2 ke 5. 5 − 2 = 3.",
        "id": "M8-08",
        "mapping": "Padanan kandungan DSKP"
      }
    ]
  }
];
