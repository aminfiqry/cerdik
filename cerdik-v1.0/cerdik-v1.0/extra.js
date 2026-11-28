// Warisan latihan Matematik Tahun 2–6. Pola ringkas ini belum dipetakan penuh
// kepada DSKP; setiap item kekal sebagai latihan asas dan perlu diperluas.
const extraBanks = {};

function buildMath(year) {
  const bank = [];
  function add(topic, prompt, value, explanation) {
    const distractors = [value + 1, value - 1, value + 10].filter(n => n !== value);
    bank.push({
      topic,
      prompt,
      answer: String(value),
      distractors: distractors.map(String),
      explanation,
      level: 'Latihan'
    });
  }

  for (let i = 1; i <= 25; i++) {
    const x = i * 10 * year + 3;
    const b = i + year;
    add('Nombor dan operasi', `${x} + ${b} = ?`, x + b, `${x} + ${b} = ${x + b}.`);
    add('Nombor dan operasi', `${x} - ${b} = ?`, x - b, `${x} - ${b} = ${x - b}.`);

    // Vary both factors so no multiplication or division prompt repeats.
    const factor = 2 + Math.floor((i - 1) / 9);
    const divisor = 2 + ((i - 1) % 9);
    add('Darab dan bahagi', `${divisor} × ${factor} = ?`, divisor * factor,
      `${divisor} kumpulan dengan ${factor} dalam setiap kumpulan berjumlah ${divisor * factor}.`);
    add('Darab dan bahagi', `${divisor * factor} ÷ ${divisor} = ?`, factor,
      `${divisor * factor} dibahagi kepada ${divisor} kumpulan sama banyak ialah ${factor}.`);

    add('Wang', `RM${x} - RM${b} = RM?`, x - b, `Baki ialah RM${x - b}.`);
    add('Ukuran', `${i} m = ? cm`, i * 100, '1 m = 100 cm.');
    if (year >= 3) {
      const denominator = 2 + ((i - 1) % 9);
      add('Pecahan', `1/${denominator} daripada ${denominator * b} ialah?`, b,
        `${denominator * b} ÷ ${denominator} = ${b}.`);
    }
    if (year >= 4) add('Peratus', `10% daripada ${i * 20} ialah?`, i * 2,
      '10% bersamaan satu persepuluh; bahagikan nilai dengan 10.');
    if (year >= 5) {
      const length = i + 2;
      add('Geometri', `Luas segi empat tepat ${length} cm × ${divisor} cm ialah? (cm²)`, length * divisor,
        `Luas = panjang × lebar, jadi ${length} × ${divisor} = ${length * divisor} cm².`);
    }
  }
  return bank;
}

for (let year = 2; year <= 6; year++) extraBanks[year] = buildMath(year);
