// Original worked examples for the eight topics in the Year 1 mathematics bank.
const mathLessons = {
  'Nombor Bulat hingga 100': {
    visual: ['10', '10', '+', '1', '1', '1', '=', '23'],
    prompt: 'Apakah nombor yang terdiri daripada 2 puluh dan 3 sa?',
    steps: ['2 puluh bersamaan 20.', '3 sa bersamaan 3.', '20 + 3 = 23.'],
  },
  'Operasi Asas': {
    visual: ['🍎🍎🍎', '+', '🍎🍎', '=', '🍎🍎🍎🍎🍎'],
    prompt: 'Aina ada 3 biji epal. Dia menerima 2 biji lagi. Berapakah jumlahnya?',
    steps: ['Mula dengan 3 biji epal.', 'Kira 2 lagi selepas 3: 4, 5.', 'Jumlahnya ialah 5 biji epal.'],
  },
  'Pecahan': {
    visual: ['■', '□', '=', '½'],
    prompt: 'Sekeping roti dibahagi kepada 2 bahagian sama besar. Apakah pecahan bagi 1 bahagian?',
    steps: ['Ada 2 bahagian yang sama besar.', 'Ambil 1 daripada 2 bahagian itu.', 'Pecahannya ialah satu perdua, ½.'],
  },
  'Wang': {
    visual: ['50 sen', '−', '20 sen', '=', '30 sen'],
    prompt: 'Pensel berharga 20 sen. Jika kamu bayar 50 sen, berapakah bakinya?',
    steps: ['Wang yang dibayar ialah 50 sen.', 'Tolak harga pensel, iaitu 20 sen.', 'Bakinya ialah 30 sen.'],
  },
  'Masa dan Waktu': {
    visual: ['🕗 8:00', '→', '🕘 9:00'],
    prompt: 'Kelas bermula pada pukul 8 pagi dan tamat pada pukul 9 pagi. Berapa lama kelas itu?',
    steps: ['Mula pada pukul 8 pagi.', 'Kira satu jam ke hadapan, hingga pukul 9 pagi.', 'Kelas itu berlangsung selama 1 jam.'],
  },
  'Ukuran dan Sukatan': {
    visual: ['0 cm', '▬', '▬', '▬', '3 cm'],
    prompt: 'Hujung pemadam berada pada tanda 0 cm dan 3 cm pada pembaris. Berapakah panjangnya?',
    steps: ['Jajarkan satu hujung dengan tanda 0 cm.', 'Baca tanda pada hujung yang satu lagi.', 'Panjangnya ialah 3 cm.'],
  },
  'Ruang': {
    visual: ['🔺', '3 sisi lurus', '3 bucu'],
    prompt: 'Apakah bentuk yang mempunyai tiga sisi lurus dan tiga bucu?',
    steps: ['Kira sisi lurus di sekeliling bentuk.', 'Kira bucu tempat dua sisi bertemu.', 'Bentuk itu ialah segi tiga.'],
  },
  'Pengurusan Data': {
    visual: ['Epal 🍎🍎🍎', 'Pisang 🍌🍌'],
    prompt: 'Setiap gambar mewakili satu buah. Buah manakah yang lebih banyak?',
    steps: ['Kira 3 gambar epal.', 'Kira 2 gambar pisang.', 'Epal lebih banyak kerana 3 lebih besar daripada 2.'],
  },
};
