// Data soal per sub-materi dalam format LaTeX.
//
// CARA MENAMBAH SOAL & PEMAHASAN:
// 1. Pilih materi (materi1, materi2, ...), lalu tambah objek baru di dalam array-nya.
// 2. Setiap soal punya: text, options, answer, explanation.
// 3. LaTeX di teks soal:
//    - Inline (di tengah kalimat): \\( rumus \\)   contoh: "Nilai \\( 2+2 \\) adalah \\( 4 \\)."
//    - Display (rumus sendiri): \\[ rumus \\]   contoh: "\\[ \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\]"
// 4. LaTeX di pembahasan (explanation):
//    - Sama: \\( ... \\) atau \\[ ... \\] di dalam string.
//    - Atau satu blok LaTeX (tanpa pembatas): langsung tulis \\begin{aligned} ... \\end{aligned}
//      pakai template literal (backtick), contoh:
//      explanation: `\\begin{aligned} & = ... \\\\ & = ... \\end{aligned}`
// 5. Pecahan: \\frac{a}{b}. Pangkat: x^2. Akar: \\sqrt{x}. Kali: \\times. Bagi: \\div.
// 6. options: array pilihan, masing-masing { label: "Teks jawaban" }. Bisa 2–4 opsi (tampil sebagai A, B, C, D).
//    answer: indeks jawaban benar (0 = A, 1 = B, 2 = C, 3 = D). Boleh juga answer: true/false untuk 2 opsi (true=A, false=B).

window.quizData = {
  // Materi 1: Aljabar
  materi1: [
    {
      nomor: 1,
      text: "\\(\\lim_{x \\to 0} \\frac{x^2 + 2x}{x}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{x(x + 2)}{x} \\\\ 
      & = \\lim_{x \\to 0} (x + 2) \\\\ 
      & = 0 + 2 = 2
      \\end{aligned}`,
    },
    {
      nomor: 2,
      text: "\\(\\lim_{x \\to -2} \\frac{x^2 + 3x + 2}{x + 2}\\)",
      options: [
        { label: "-2" },
        { label: "-1" },
        { label: "0" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 1,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to -2} \\frac{(x+1)(x+2)}{x+2} \\\\ 
      & = \\lim_{x \\to -2} (x + 1) \\\\ 
      & = -2 + 1 = -1
      \\end{aligned}`,
    },
    {
      nomor: 3,
      text: "\\(\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}\\)",
      options: [
        { label: "0" },
        { label: "3" },
        { label: "6" },
        { label: "9" },
        { label: "12" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} \\\\ 
      & = \\lim_{x \\to 3} (x + 3) \\\\ 
      & = 3 + 3 = 6
      \\end{aligned}`,
    },
    {
      nomor: 4,
      text: "\\(\\lim_{x \\to 1} \\frac{x^2 + 4x - 5}{x - 1}\\)",
      options: [
        { label: "4" },
        { label: "5" },
        { label: "6" },
        { label: "7" },
        { label: "8" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 1} \\frac{(x+5)(x-1)}{x-1} \\\\ 
      & = \\lim_{x \\to 1} (x + 5) \\\\ 
      & = 1 + 5 = 6
      \\end{aligned}`,
    },
    {
      nomor: 5,
      text: "\\(\\lim_{x \\to -3} \\frac{x^2 + 5x + 6}{x + 3}\\)",
      options: [
        { label: "-2" },
        { label: "-1" },
        { label: "0" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 1,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to -3} \\frac{(x+3)(x+2)}{x+3} \\\\ 
      & = \\lim_{x \\to -3} (x + 2) \\\\ 
      & = -3 + 2 = -1
      \\end{aligned}`,
    },
    {
      nomor: 6,
      text: "\\(\\lim_{x \\to 2} \\frac{2x^2 - 8}{x - 2}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "12" },
        { label: "16" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 2} \\frac{2(x-2)(x+2)}{x-2} \\\\ 
      & = \\lim_{x \\to 2} 2(x + 2) \\\\ 
      & = 2(2 + 2) = 8
      \\end{aligned}`,
    },
    {
      nomor: 7,
      text: "\\(\\lim_{x \\to 5} \\frac{x^2 - 25}{x^2 - 4x - 5}\\)",
      options: [
        { label: "5/3" },
        { label: "5/6" },
        { label: "10/3" },
        { label: "10/6" },
        { label: "0" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 5} \\frac{(x-5)(x+5)}{(x-5)(x+1)} \\\\ 
      & = \\frac{5+5}{5+1} = \\frac{10}{6} = \\frac{5}{3}
      \\end{aligned}`,
    },
    {
      nomor: 8,
      text: "\\(\\lim_{x \\to 0} \\frac{3x^2 - 5x}{x}\\)",
      options: [
        { label: "-5" },
        { label: "-3" },
        { label: "0" },
        { label: "3" },
        { label: "5" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{x(3x - 5)}{x} \\\\ 
      & = \\lim_{x \\to 0} (3x - 5) \\\\ 
      & = 0 - 5 = -5
      \\end{aligned}`,
    },
    {
      nomor: 9,
      text: "\\(\\lim_{x \\to -1} \\frac{x^2 - 1}{x^2 + 3x + 2}\\)",
      options: [
        { label: "-2" },
        { label: "-1" },
        { label: "0" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to -1} \\frac{(x-1)(x+1)}{(x+1)(x+2)} \\\\ 
      & = \\frac{-1-1}{-1+2} = \\frac{-2}{1} = -2
      \\end{aligned}`,
    },
    {
      nomor: 10,
      text: "\\(\\lim_{x \\to 4} \\frac{x^2 - 16}{x^2 - 5x + 4}\\)",
      options: [
        { label: "4/3" },
        { label: "8/3" },
        { label: "4" },
        { label: "8" },
        { label: "1" },
      ],
      answer: 1,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 4} \\frac{(x-4)(x+4)}{(x-4)(x-1)} \\\\ 
      & = \\frac{4+4}{4-1} = \\frac{8}{3}
      \\end{aligned}`,
    },
    {
      nomor: 11,
      text: "\\(\\lim_{x \\to 2} \\frac{x^3 - 8}{x - 2}\\)",
      options: [
        { label: "4" },
        { label: "8" },
        { label: "12" },
        { label: "16" },
        { label: "24" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 2} \\frac{(x-2)(x^2+2x+4)}{x-2} \\\\ 
      & = 2^2 + 2(2) + 4 = 12
      \\end{aligned}`,
    },
    {
      nomor: 12,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sqrt{x + 1} - 1}{x}\\)",
      options: [
        { label: "0" },
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{\\sqrt{x+1}-1}{x} \\cdot \\frac{\\sqrt{x+1}+1}{\\sqrt{x+1}+1} \\\\ 
      & = \\lim_{x \\to 0} \\frac{x+1-1}{x(\\sqrt{x+1}+1)} \\\\ 
      & = \\frac{1}{\\sqrt{0+1}+1} = 0.5
      \\end{aligned}`,
    },
    {
      nomor: 13,
      text: "\\(\\lim_{x \\to 4} \\frac{x - 4}{\\sqrt{x} - 2}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 3,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 4} \\frac{(\\sqrt{x}-2)(\\sqrt{x}+2)}{\\sqrt{x}-2} \\\\ 
      & = \\sqrt{4} + 2 = 4
      \\end{aligned}`,
    },
    {
      nomor: 14,
      text: "\\(\\lim_{x \\to 3} \\frac{x^2 - 9}{\\sqrt{x^2 + 7} - 4}\\)",
      options: [
        { label: "4" },
        { label: "8" },
        { label: "12" },
        { label: "16" },
        { label: "20" },
      ],
      answer: 1,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 3} \\frac{(x^2-9)(\\sqrt{x^2+7}+4)}{(x^2+7)-16} \\\\ 
      & = \\lim_{x \\to 3} (\\sqrt{x^2+7}+4) \\\\ 
      & = \\sqrt{9+7}+4 = 8
      \\end{aligned}`,
    },
    {
      nomor: 15,
      text: "\\(\\lim_{x \\to 0} \\frac{x}{\\sqrt{4 + x} - 2}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 3,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{x(\\sqrt{4+x}+2)}{(4+x)-4} \\\\ 
      & = \\sqrt{4+0}+2 = 4
      \\end{aligned}`,
    },
    {
      nomor: 16,
      text: "\\(\\lim_{x \\to 7} \\frac{x - 7}{\\sqrt{x + 2} - 3}\\)",
      options: [
        { label: "3" },
        { label: "4" },
        { label: "5" },
        { label: "6" },
        { label: "7" },
      ],
      answer: 3,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 7} \\frac{(x-7)(\\sqrt{x+2}+3)}{(x+2)-9} \\\\ 
      & = \\sqrt{7+2}+3 = 6
      \\end{aligned}`,
    },
    {
      nomor: 17,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - \\sqrt{1 - x}}{x}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "1.5" },
        { label: "2" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{(1+x)-(1-x)}{x(\\sqrt{1+x}+\\sqrt{1-x})} \\\\ 
      & = \\frac{2}{\\sqrt{1}+\\sqrt{1}} = 1
      \\end{aligned}`,
    },
    {
      nomor: 18,
      text: "\\(\\lim_{x \\to 1} \\frac{\\sqrt{x} - 1}{x - 1}\\)",
      options: [
        { label: "0" },
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 1} \\frac{\\sqrt{x}-1}{(\\sqrt{x}-1)(\\sqrt{x}+1)} \\\\ 
      & = \\frac{1}{\\sqrt{1}+1} = 0.5
      \\end{aligned}`,
    },
    {
      nomor: 19,
      text: "\\(\\lim_{x \\to 2} \\frac{\\sqrt{x + 2} - 2}{x - 2}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 2} \\frac{x+2-4}{(x-2)(\\sqrt{x+2}+2)} \\\\ 
      & = \\frac{1}{\\sqrt{2+2}+2} = 0.25
      \\end{aligned}`,
    },
    {
      nomor: 20,
      text: "\\(\\lim_{x \\to 4} \\frac{2 - \\sqrt{x}}{4 - x}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "0" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 4} \\frac{2-\\sqrt{x}}{(2-\\sqrt{x})(2+\\sqrt{x})} \\\\ 
      & = \\frac{1}{2+\\sqrt{4}} = 0.25
      \\end{aligned}`,
    },
    {
      nomor: 21,
      text: "\\(\\lim_{x \\to 0} \\frac{x^2}{\\sqrt{x^2 + 1} - 1}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{x^2(\\sqrt{x^2+1}+1)}{(x^2+1)-1} \\\\ 
      & = \\sqrt{0+1}+1 = 2
      \\end{aligned}`,
    },
    {
      nomor: 22,
      text: "\\(\\lim_{x \\to 3} \\frac{\\sqrt{2x + 3} - 3}{x - 3}\\)",
      options: [
        { label: "1/3" },
        { label: "2/3" },
        { label: "1" },
        { label: "1.5" },
        { label: "2" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 3} \\frac{2x+3-9}{(x-3)(\\sqrt{2x+3}+3)} \\\\ 
      & = \\frac{2}{\\sqrt{9}+3} = \\frac{2}{6} = 1/3
      \\end{aligned}`,
    },
    {
      nomor: 23,
      text: "\\(\\lim_{x \\to 5} \\frac{x - 5}{\\sqrt{x^2 - 9} - 4}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "1.25" },
        { label: "0.8" },
        { label: "5" },
      ],
      answer: 3,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 5} \\frac{(x-5)(\\sqrt{x^2-9}+4)}{(x^2-9)-16} \\\\ 
      & = \\frac{\\sqrt{25-9}+4}{5+5} = \\frac{8}{10} = 0.8
      \\end{aligned}`,
    },
    {
      nomor: 24,
      text: "\\(\\lim_{x \\to 2} \\frac{x^2 - 4}{\\sqrt{x + 2} - 2}\\)",
      options: [
        { label: "4" },
        { label: "8" },
        { label: "12" },
        { label: "16" },
        { label: "20" },
      ],
      answer: 3,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 2} \\frac{(x-2)(x+2)(\\sqrt{x+2}+2)}{x+2-4} \\\\ 
      & = (2+2)(\\sqrt{2+2}+2) = 4 \\times 4 = 16
      \\end{aligned}`,
    },
    {
      nomor: 25,
      text: "\\(\\lim_{x \\to 0} \\frac{1 - \\sqrt{1 - x^2}}{x^2}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 1,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{1-(1-x^2)}{x^2(1+\\sqrt{1-x^2})} \\\\ 
      & = \\frac{1}{1+\\sqrt{1}} = 0.5
      \\end{aligned}`,
    },
    {
      nomor: 26,
      text: "\\(\\lim_{x \\to 9} \\frac{\\sqrt{x} - 3}{x - 9}\\)",
      options: [
        { label: "1/3" },
        { label: "1/6" },
        { label: "1/9" },
        { label: "3" },
        { label: "6" },
      ],
      answer: 1,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 9} \\frac{\\sqrt{x}-3}{(\\sqrt{x}-3)(\\sqrt{x}+3)} \\\\ 
      & = \\frac{1}{\\sqrt{9}+3} = 1/6
      \\end{aligned}`,
    },
    {
      nomor: 27,
      text: "\\(\\lim_{x \\to 1} \\frac{1 - x}{2 - \\sqrt{x + 3}}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 3,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 1} \\frac{(1-x)(2+\\sqrt{x+3})}{4-(x+3)} \\\\ 
      & = 2+\\sqrt{1+3} = 4
      \\end{aligned}`,
    },
    {
      nomor: 28,
      text: "\\(\\lim_{x \\to 2} \\frac{\\sqrt{3x - 2} - 2}{x - 2}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "0.75" },
        { label: "1" },
        { label: "1.25" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 2} \\frac{3x-2-4}{(x-2)(\\sqrt{3x-2}+2)} \\\\ 
      & = \\frac{3}{\\sqrt{3(2)-2}+2} = \\frac{3}{4} = 0.75
      \\end{aligned}`,
    },
    {
      nomor: 29,
      text: "\\(\\lim_{x \\to 0} \\frac{x}{\\sqrt{9 + x} - 3}\\)",
      options: [
        { label: "1" },
        { label: "3" },
        { label: "6" },
        { label: "9" },
        { label: "12" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{x(\\sqrt{9+x}+3)}{9+x-9} \\\\ 
      & = \\sqrt{9+0}+3 = 6
      \\end{aligned}`,
    },
    {
      nomor: 30,
      text: "\\(\\lim_{x \\to 6} \\frac{\\sqrt{x - 2} - 2}{x - 6}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "0.75" },
        { label: "1" },
        { label: "1.25" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 6} \\frac{x-2-4}{(x-6)(\\sqrt{x-2}+2)} \\\\ 
      & = \\frac{1}{\\sqrt{6-2}+2} = 0.25
      \\end{aligned}`,
    },
    {
      nomor: 31,
      text: "\\(\\lim_{x \\to 1} \\frac{x^2 - 1}{\\sqrt{x^2 + 3} - 2}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 3,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 1} \\frac{(x^2-1)(\\sqrt{x^2+3}+2)}{x^2+3-4} \\\\ 
      & = \\sqrt{1+3}+2 = 4
      \\end{aligned}`,
    },
    {
      nomor: 32,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sqrt{x^2 + 9} - 3}{x^2}\\)",
      options: [
        { label: "1/3" },
        { label: "1/6" },
        { label: "1/9" },
        { label: "0" },
        { label: "1" },
      ],
      answer: 1,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{x^2+9-9}{x^2(\\sqrt{x^2+9}+3)} \\\\ 
      & = \\frac{1}{\\sqrt{0+9}+3} = 1/6
      \\end{aligned}`,
    },
    {
      nomor: 33,
      text: "\\(\\lim_{x \\to 4} \\frac{\\sqrt{2x + 1} - 3}{x - 4}\\)",
      options: [
        { label: "1/3" },
        { label: "2/3" },
        { label: "1" },
        { label: "1.5" },
        { label: "2" },
      ],
      answer: 0,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 4} \\frac{2x+1-9}{(x-4)(\\sqrt{2x+1}+3)} \\\\ 
      & = \\frac{2}{\\sqrt{2(4)+1}+3} = 1/3
      \\end{aligned}`,
    },
    {
      nomor: 34,
      text: "\\(\\lim_{x \\to 2} \\frac{4 - x^2}{3 - \\sqrt{x^2 + 5}}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "6" },
        { label: "8" },
        { label: "10" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 2} \\frac{(4-x^2)(3+\\sqrt{x^2+5})}{9-(x^2+5)} \\\\ 
      & = 3+\\sqrt{2^2+5} = 6
      \\end{aligned}`,
    },
    {
      nomor: 35,
      text: "\\(\\lim_{x \\to 0} \\frac{2x^2}{1 - \\sqrt{1 - x^2}}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "0" },
      ],
      answer: 2,
      explanation: `\\begin{aligned} 
      & = \\lim_{x \\to 0} \\frac{2x^2(1+\\sqrt{1-x^2})}{1-(1-x^2)} \\\\ 
      & = 2(1+\\sqrt{1}) = 4
      \\end{aligned}`,
    },
  ],

  // Materi 2: Trigonometri
  materi2: [
    {
      nomor: 1,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sin 4x}{2x}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "8" },
      ],
      answer: 1,
      explanation: `Berdasarkan teorema limit trigonometri dasar: \\(\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\frac{a}{b}\\). 
    Di sini kita memiliki \\(a = 4\\) dan \\(b = 2\\). 
    Maka hasilnya adalah \\(\\frac{4}{2} = 2\\).`,
    },
    {
      nomor: 2,
      text: "\\(\\lim_{x \\to 0} \\frac{3x}{\\tan 6x}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "3" },
      ],
      answer: 1,
      explanation: `Sesuai dengan sifat limit fungsi tangen: \\(\\lim_{x \\to 0} \\frac{ax}{\\tan bx} = \\frac{a}{b}\\). 
    Dengan mensubstitusi nilai \\(a = 3\\) dan \\(b = 6\\), kita mendapatkan: 
    \\(\\frac{3}{6} = \\frac{1}{2} = 0.5\\).`,
    },
    {
      nomor: 3,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sin 5x}{\\tan 2x}\\)",
      options: [
        { label: "2" },
        { label: "2.5" },
        { label: "5" },
        { label: "7" },
        { label: "10" },
      ],
      answer: 1,
      explanation: `Kita dapat membagi pembilang dan penyebut dengan \\(x\\): 
    \\(\\lim_{x \\to 0} \\frac{\\sin 5x/x}{\\tan 2x/x} = \\frac{5}{2} = 2.5\\). 
    Secara praktis, kita cukup mengambil perbandingan koefisiennya saja.`,
    },
    {
      nomor: 4,
      text: "\\(\\lim_{x \\to 0} \\frac{2\\sin 3x}{\\sin 2x}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "6" },
      ],
      answer: 2,
      explanation: `Angka 2 adalah konstanta yang bisa dikeluarkan dari limit. 
    \\(2 \\times \\lim_{x \\to 0} \\frac{\\sin 3x}{\\sin 2x} = 2 \\times \\frac{3}{2}\\). 
    Setelah dikalikan, hasilnya adalah \\(3\\).`,
    },
    {
      nomor: 5,
      text: "\\(\\lim_{x \\to 0} \\frac{\\tan 8x}{4x}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "32" },
      ],
      answer: 1,
      explanation: `Mengikuti aturan dasar limit trigonometri untuk tangen: 
    \\(\\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}\\). 
    Maka, \\(\\frac{8}{4} = 2\\).`,
    },
    {
      nomor: 6,
      text: "\\(\\lim_{x \\to 0} \\frac{x^2}{\\sin^2 3x}\\)",
      options: [
        { label: "1/3" },
        { label: "1/6" },
        { label: "1/9" },
        { label: "3" },
        { label: "9" },
      ],
      answer: 2,
      explanation: `Bentuk ini bisa diubah menjadi kuadrat dari sebuah limit: 
    \\((\\lim_{x \\to 0} \\frac{x}{\\sin 3x})^2 = (\\frac{1}{3})^2\\). 
    Hasil akhirnya adalah \\(\\frac{1}{9}\\).`,
    },
    {
      nomor: 7,
      text: "\\(\\lim_{x \\to 0} \\frac{\\tan^2 2x}{x^2}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
      ],
      answer: 2,
      explanation: `Sama seperti soal sebelumnya, kita kelompokkan kuadratnya: 
    \\((\\lim_{x \\to 0} \\frac{\\tan 2x}{x})^2 = (2)^2\\). 
    Maka didapatkan hasil \\(4\\).`,
    },
    {
      nomor: 8,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sin 3x \\tan 2x}{x^2}\\)",
      options: [
        { label: "1" },
        { label: "3" },
        { label: "5" },
        { label: "6" },
        { label: "9" },
      ],
      answer: 3,
      explanation: `Pisahkan menjadi dua bagian limit: 
    \\(\\lim_{x \\to 0} \\frac{\\sin 3x}{x} \\times \\lim_{x \\to 0} \\frac{\\tan 2x}{x}\\). 
    Hasilnya adalah \\(3 \\times 2 = 6\\).`,
    },
    {
      nomor: 9,
      text: "\\(\\lim_{x \\to 0} \\frac{4x^2}{\\sin 2x \\tan x}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
      ],
      answer: 1,
      explanation: `Pecah penyebutnya untuk masing-masing \\(x\\): 
    \\(4 \\times (\\lim_{x \\to 0} \\frac{x}{\\sin 2x}) \\times (\\lim_{x \\to 0} \\frac{x}{\\tan x})\\). 
    Menjadi: \\(4 \\times \\frac{1}{2} \\times 1 = 2\\).`,
    },
    {
      nomor: 10,
      text: "\\(\\lim_{x \\to \\pi/2} (\\sin x + \\cos x)\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "1/2" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 1,
      explanation: `Karena fungsi kontinu pada titik tersebut, gunakan substitusi langsung: 
    \\(\\sin(\\pi/2) + \\cos(\\pi/2)\\). 
    Nilai \\(\\sin 90^\\circ = 1\\) dan \\(\\cos 90^\\circ = 0\\). 
    Hasilnya: \\(1 + 0 = 1\\).`,
    },
    {
      nomor: 11,
      text: "\\(\\lim_{x \\to 0} \\frac{1 - \\cos 2x}{x^2}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
        { label: "8" },
      ],
      answer: 2,
      explanation: `Gunakan identitas sudut ganda: \\(1 - \\cos 2x = 2\\sin^2 x\\). 
    Limit menjadi: \\(\\lim_{x \\to 0} \\frac{2\\sin^2 x}{x^2} = 2 \\times 1^2 = 2\\). 
    Alternatifnya, gunakan rumus cepat \\(\\frac{1}{2}a^2\\) untuk \\(1 - \\cos ax\\).`,
    },
    {
      nomor: 12,
      text: "\\(\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{2x^2}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
        { label: "32" },
      ],
      answer: 1,
      explanation: `Ubah pembilang: \\(1 - \\cos 4x = 2\\sin^2 2x\\). 
    Limit: \\(\\lim_{x \\to 0} \\frac{2\\sin^2 2x}{2x^2} = \\frac{\\sin^2 2x}{x^2} = (2)^2 = 4\\).`,
    },
    {
      nomor: 13,
      text: "\\(\\lim_{x \\to 0} \\frac{1 - \\cos x}{x \\sin x}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 1,
      explanation: `Gunakan rumus \\(1 - \\cos x = 2\\sin^2(x/2)\\). 
    Maka limit menjadi: \\(\\frac{2\\sin^2(x/2)}{x \\sin x} = \\frac{2 \\times (1/2)^2}{1 \\times 1} = \\frac{2/4}{1} = 0.5\\).`,
    },
    {
      nomor: 14,
      text: "\\(\\lim_{x \\to 0} \\frac{1 - \\cos 6x}{\\tan^2 3x}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "6" },
        { label: "9" },
      ],
      answer: 1,
      explanation: `Gunakan rumus cepat \\(\\frac{1}{2}a^2\\) untuk pembilang: 
    \\(1 - \\cos 6x \\approx \\frac{1}{2}(6)^2 x^2 = 18x^2\\). 
    Penyebut: \\(\\tan^2 3x \\approx (3)^2 x^2 = 9x^2\\). 
    Hasilnya: \\(\\frac{18x^2}{9x^2} = 2\\).`,
    },
    {
      nomor: 15,
      text: "\\(\\lim_{x \\to 0} \\frac{2 - 2\\cos 2x}{x^2}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
        { label: "32" },
      ],
      answer: 1,
      explanation: `Faktorkan angka 2: \\(2(1 - \\cos 2x)\\). 
    Berdasarkan identitas, \\(1 - \\cos 2x = 2\\sin^2 x\\). 
    Maka: \\(\\lim_{x \\to 0} \\frac{4\\sin^2 x}{x^2} = 4 \\times 1^2 = 4\\).`,
    },
    {
      nomor: 16,
      text: "\\(\\lim_{x \\to 0} \\frac{\\cos 4x - 1}{x \\tan 2x}\\)",
      options: [
        { label: "-4" },
        { label: "-2" },
        { label: "0" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 0,
      explanation: `Ingat bahwa \\(\\cos ax - 1 = -(1 - \\cos ax) = -\\frac{1}{2}a^2 x^2\\). 
    Pembilang: \\(-\\frac{1}{2}(4)^2 = -8\\). Penyebut: \\(1 \\times 2 = 2\\). 
    Hasilnya: \\(\\frac{-8}{2} = -4\\).`,
    },
    {
      nomor: 17,
      text: "\\(\\lim_{x \\to 0} \\frac{x \\sin 2x}{1 - \\cos 4x}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 0,
      explanation: `Ubah penyebut: \\(1 - \\cos 4x = 2\\sin^2 2x\\). 
    Limit: \\(\\lim_{x \\to 0} \\frac{x \\sin 2x}{2\\sin^2 2x} = \\frac{1 \\times 2}{2 \\times 2^2} = \\frac{2}{8} = 0.25\\).`,
    },
    {
      nomor: 18,
      text: "\\(\\lim_{x \\to 0} \\frac{1 - \\cos^2 x}{x^2}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "0.5" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 1,
      explanation: `Identitas Pythagoras: \\(1 - \\cos^2 x = \\sin^2 x\\). 
    Limit menjadi bentuk standar: \\(\\lim_{x \\to 0} \\frac{\\sin^2 x}{x^2} = 1\\).`,
    },
    {
      nomor: 19,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sin^2 3x}{1 - \\cos 2x}\\)",
      options: [
        { label: "1.5" },
        { label: "3" },
        { label: "4.5" },
        { label: "9" },
        { label: "18" },
      ],
      answer: 2,
      explanation: `Ubah penyebut: \\(1 - \\cos 2x = 2\\sin^2 x\\). 
    Pecahan koefisien: \\(\\frac{3^2}{2 \\times 1^2} = \\frac{9}{2} = 4.5\\).`,
    },
    {
      nomor: 20,
      text: "\\(\\lim_{x \\to 0} \\frac{1 - \\cos 2x}{1 - \\cos 4x}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 0,
      explanation: `Gunakan perbandingan kuadrat koefisien dari rumus \\(\\frac{1}{2}a^2\\): 
    \\(\\frac{1/2 \\times 2^2}{1/2 \\times 4^2} = \\frac{4}{16} = 0.25\\).`,
    },
    {
      nomor: 21,
      text: "\\(\\lim_{x \\to 2} \\frac{\\sin(x - 2)}{x^2 - 4}\\)",
      options: [
        { label: "0" },
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 1,
      explanation: `Faktorkan penyebut: \\(x^2 - 4 = (x-2)(x+2)\\). 
    Misalkan \\(u = x-2\\), saat \\(x \\to 2\\), \\(u \\to 0\\). 
    Limit: \\(\\lim_{u \\to 0} \\frac{\\sin u}{u} \\times \\lim_{x \\to 2} \\frac{1}{x+2} = 1 \\times \\frac{1}{4} = 0.25\\).`,
    },
    {
      nomor: 22,
      text: "\\(\\lim_{x \\to 3} \\frac{\\tan(x - 3)}{x^2 - 9}\\)",
      options: [
        { label: "1/3" },
        { label: "1/6" },
        { label: "1/9" },
        { label: "0" },
        { label: "1" },
      ],
      answer: 1,
      explanation: `Faktorkan penyebut menjadi \\((x-3)(x+3)\\). 
    Bagian \\(\\frac{\\tan(x-3)}{x-3}\\) bernilai 1. 
    Sisanya substitusi \\(x=3\\) ke \\(\\frac{1}{x+3}\\), didapat \\(\\frac{1}{6}\\).`,
    },
    {
      nomor: 23,
      text: "\\(\\lim_{x \\to 1} \\frac{\\sin(2x - 2)}{x - 1}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "0" },
      ],
      answer: 1,
      explanation: `Faktorkan argumen sinus: \\(\\sin 2(x - 1)\\). 
    Karena penyebutnya adalah \\((x - 1)\\), berdasarkan sifat dasar, hasilnya adalah koefisiennya, yaitu 2.`,
    },
    {
      nomor: 24,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sin x - \\tan x}{x^3}\\)",
      options: [
        { label: "-1" },
        { label: "-0.5" },
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
      ],
      answer: 1,
      explanation: `Ubah \\(\\tan x\\) menjadi \\(\\frac{\\sin x}{\\cos x}\\): 
    \\(\\frac{\\sin x (1 - 1/\\cos x)}{x^3} = \\frac{\\sin x ((\\cos x - 1)/\\cos x)}{x^3}\\). 
    Ini menyederhanakan menjadi \\(1 \\times -1/2 \\times 1 = -0.5\\).`,
    },
    {
      nomor: 25,
      text: "\\(\\lim_{x \\to \\pi/4} \\frac{\\cos x - \\sin x}{\\cos 2x}\\)",
      options: [
        { label: "\\(\\frac{1}{2}\\sqrt{2}\\)" },
        { label: "\\(\\sqrt{2}\\)" },
        { label: "1" },
        { label: "0" },
        { label: "2" },
      ],
      answer: 0,
      explanation: `Identitas \\(\\cos 2x = \\cos^2 x - \\sin^2 x = (\\cos x - \\sin x)(\\cos x + \\sin x)\\). 
    Coret faktor yang sama, tersisa \\(\\frac{1}{\\cos x + \\sin x}\\). 
    Substitusi \\(x = 45^\\circ\\): \\(\\frac{1}{1/2\\sqrt{2} + 1/2\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = 1/2\\sqrt{2}\\).`,
    },
    {
      nomor: 26,
      text: "\\(\\lim_{x \\to \\pi} \\frac{\\sin(x - \\pi)}{2x - 2\\pi}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "\\(\\pi\\)" },
      ],
      answer: 1,
      explanation: `Faktorkan penyebut: \\(2(x - \\pi)\\). 
    Limit menjadi \\(\\frac{1}{2} \\times \\frac{\\sin(x-\\pi)}{x-\\pi}\\). 
    Nilainya adalah \\(1/2 = 0.5\\).`,
    },
    {
      nomor: 27,
      text: "\\(\\lim_{x \\to 0} \\frac{\\cos 3x - \\cos x}{x^2}\\)",
      options: [
        { label: "-4" },
        { label: "-2" },
        { label: "0" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 0,
      explanation: `Gunakan rumus selisih cosinus: \\(\\cos A - \\cos B = -2\\sin \\frac{A+B}{2} \\sin \\frac{A-B}{2}\\). 
    Atau gunakan rumus praktis: \\(\\frac{-(a^2 - b^2)}{2}\\). 
    Maka: \\(\\frac{-(3^2 - 1^2)}{2} = \\frac{-8}{2} = -4\\).`,
    },
    {
      nomor: 28,
      text: "\\(\\lim_{x \\to 0} \\frac{\\cos 5x - \\cos 3x}{x \\sin 2x}\\)",
      options: [
        { label: "-8" },
        { label: "-4" },
        { label: "-2" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 1,
      explanation: `Pembilang: \\(\\frac{-(5^2 - 3^2)}{2} = \\frac{-16}{2} = -8\\). 
    Penyebut: koefisiennya adalah \\(1 \\times 2 = 2\\). 
    Hasilnya: \\(\\frac{-8}{2} = -4\\).`,
    },
    {
      nomor: 29,
      text: "\\(\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{\\sin(x - 2)}\\)",
      options: [
        { label: "-2" },
        { label: "-1" },
        { label: "0" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 1,
      explanation: `Faktorkan pembilang: \\((x-2)(x-3)\\). 
    Pasangan \\(\\frac{x-2}{\\sin(x-2)}\\) bernilai 1. 
    Lalu masukkan \\(x=2\\) ke \\((x-3)\\), didapat \\(2-3 = -1\\).`,
    },
    {
      nomor: 30,
      text: "\\(\\lim_{x \\to 0} \\frac{\\tan 3x - 3x}{x^3}\\)",
      options: [
        { label: "0" },
        { label: "3" },
        { label: "9" },
        { label: "27" },
        { label: "1" },
      ],
      answer: 2,
      explanation: `Menggunakan deret Taylor: \\(\\tan(u) = u + \\frac{1}{3}u^3 + \\dots\\). 
    Maka \\(\\tan 3x \\approx 3x + \\frac{1}{3}(3x)^3 = 3x + 9x^3\\). 
    Substitusi: \\(\\frac{(3x + 9x^3) - 3x}{x^3} = \\frac{9x^3}{x^3} = 9\\).`,
    },
    {
      nomor: 31,
      text: "\\(\\lim_{x \\to \\pi/2} \\frac{\\cos x}{x - \\pi/2}\\)",
      options: [
        { label: "-1" },
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 0,
      explanation: `Gunakan hubungan \\(\\cos x = \\sin(\\pi/2 - x)\\). 
    Penyebut dapat ditulis sebagai \\(-(1/2\\pi - x)\\). 
    Limit menjadi \\(\\frac{\\sin u}{-u}\\) yang hasilnya adalah -1.`,
    },
    {
      nomor: 32,
      text: "\\(\\lim_{x \\to 0} \\frac{\\sqrt{1 + \\sin x} - \\sqrt{1 - \\sin x}}{x}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 2,
      explanation: `Kalikan dengan akar sekawan. 
    Pembilang menjadi \\((1 + \\sin x) - (1 - \\sin x) = 2\\sin x\\). 
    Penyebut menjadi \\(x(\\sqrt{...} + \\sqrt{...})\\). 
    Saat \\(x=0\\), akar sekawan bernilai \\(1+1=2\\). 
    Limit: \\(\\frac{2\\sin x}{x \\cdot 2} = \\frac{\\sin x}{x} = 1\\).`,
    },
    {
      nomor: 33,
      text: "\\(\\lim_{x \\to 1} \\frac{\\tan(x^2 - 1)}{x - 1}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
      ],
      answer: 2,
      explanation: `Faktorkan argumen tangen: \\(\\tan((x-1)(x+1))\\). 
    Pisahkan limit: \\(\\lim_{x \\to 1} \\frac{\\tan(x-1)}{x-1} \\times \\lim_{x \\to 1} (x+1)\\). 
    Hasilnya: \\(1 \\times (1+1) = 2\\).`,
    },
    {
      nomor: 34,
      text: "\\(\\lim_{x \\to 0} \\frac{x \\tan x}{1 - \\sqrt{\\cos 2x}}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 2,
      explanation: `Gunakan pendekatan \\(\\cos 2x \\approx 1 - \\frac{1}{2}(2x)^2 = 1 - 2x^2\\). 
    Akar \\(\\sqrt{1 - 2x^2} \\approx 1 - x^2\\). 
    Penyebut: \\(1 - (1 - x^2) = x^2\\). 
    Limit: \\(\\frac{x \\cdot x}{x^2} = 1\\).`,
    },
    {
      nomor: 35,
      text: "\\(\\lim_{x \\to \\infty} x \\sin(1/x)\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "\\(\\infty\\)" },
        { label: "N/A" },
      ],
      answer: 1,
      explanation: `Gunakan variabel baru \\(u = 1/x\\). Jika \\(x \\to \\infty\\), maka \\(u \\to 0\\). 
    Limit berubah menjadi \\(\\lim_{u \\to 0} \\frac{\\sin u}{u}\\). 
    Berdasarkan sifat dasar, hasilnya adalah 1.`,
    },
  ],

  // Materi 3:Tak hingga
  materi3: [
    {
      nomor: 1,
      text: "\\(\\lim_{x \\to \\infty} \\frac{5x^2 - 2x + 1}{x^2 + 3x - 4}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "5" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 3,
      explanation:
        "Pangkat tertinggi pembilang dan penyebut sama (\\(x^2\\)). Maka cukup ambil koefisiennya: \\(\\frac{5}{1} = 5\\).",
    },
    {
      nomor: 2,
      text: "\\(\\lim_{x \\to \\infty} \\frac{3x^3 + 4x^2}{x^3 - 7}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "3" },
        { label: "4" },
        { label: "7" },
      ],
      answer: 2,
      explanation:
        "Karena pangkat tertinggi sama (\\(x^3\\)), hasil limit adalah perbandingan koefisiennya: \\(\\frac{3}{1} = 3\\).",
    },
    {
      nomor: 3,
      text: "\\(\\lim_{x \\to \\infty} \\frac{x^2 - 10}{4x^2 + x}\\)",
      options: [
        { label: "0" },
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "4" },
      ],
      answer: 1,
      explanation:
        "Pangkat tertinggi sama (\\(x^2\\)). Hasil: \\(\\frac{1}{4} = 0.25\\).",
    },
    {
      nomor: 4,
      text: "\\(\\lim_{x \\to \\infty} \\frac{10x^2 - 5x + 1}{2x^2 + 8}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "5" },
        { label: "8" },
        { label: "10" },
      ],
      answer: 2,
      explanation: "Koefisien pangkat tertinggi: \\(\\frac{10}{2} = 5\\).",
    },
    {
      nomor: 5,
      text: "\\(\\lim_{x \\to \\infty} \\frac{2x^4 - x}{x^4 + 3x^2}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 2,
      explanation: "Koefisien pangkat tertinggi: \\(\\frac{2}{1} = 2\\).",
    },
    {
      nomor: 6,
      text: "\\(\\lim_{x \\to \\infty} \\frac{x^2 + 5}{3x^3 + 1}\\)",
      options: [
        { label: "0" },
        { label: "0.33" },
        { label: "1" },
        { label: "3" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 0,
      explanation:
        "Karena pangkat penyebut (\\(x^3\\)) lebih besar dari pangkat pembilang (\\(x^2\\)), maka nilai limit mendekati 0.",
    },
    {
      nomor: 7,
      text: "\\(\\lim_{x \\to \\infty} \\frac{7x^3 - 1}{x^2 + 2x}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "3.5" },
        { label: "7" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 4,
      explanation:
        "Karena pangkat pembilang (\\(x^3\\)) lebih besar dari penyebut (\\(x^2\\)), maka hasil limit adalah \\(\\infty\\).",
    },
    {
      nomor: 8,
      text: "\\(\\lim_{x \\to \\infty} \\frac{4x^2 + 3x - 2}{2x^2 + 5x + 1}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 1,
      explanation: "Koefisien pangkat tertinggi: \\(\\frac{4}{2} = 2\\).",
    },
    {
      nomor: 9,
      text: "\\(\\lim_{x \\to \\infty} \\frac{6x^5 - 2x^2}{3x^5 + x^4}\\)",
      options: [
        { label: "2" },
        { label: "3" },
        { label: "6" },
        { label: "12" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 0,
      explanation: "Koefisien pangkat tertinggi: \\(\\frac{6}{3} = 2\\).",
    },
    {
      nomor: 10,
      text: "\\(\\lim_{x \\to \\infty} \\frac{8x + 3}{2x - 5}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 1,
      explanation: "Koefisien pangkat tertinggi: \\(\\frac{8}{2} = 4\\).",
    },
    {
      nomor: 11,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(x-2)(3x+1)}{x^2 + 5}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "5" },
        { label: "6" },
      ],
      answer: 2,
      explanation:
        "Jika dijabarkan, pembilang menjadi \\(3x^2 + \\dots\\). Koefisien \\(x^2\\) adalah 3. Hasil: \\(\\frac{3}{1} = 3\\).",
    },
    {
      nomor: 12,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(2x+3)(x-1)}{2x^2 - 4}\\)",
      options: [
        { label: "0.5" },
        { label: "1" },
        { label: "1.5" },
        { label: "2" },
        { label: "3" },
      ],
      answer: 1,
      explanation:
        "Pembilang: \\(2x^2 + \\dots\\). Penyebut: \\(2x^2 - 4\\). Hasil: \\(\\frac{2}{2} = 1\\).",
    },
    {
      nomor: 13,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(4x-1)^2}{2x^2 + 3x}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
        { label: "32" },
      ],
      answer: 2,
      explanation:
        "Pembilang: \\((4x)^2 = 16x^2\\). Maka koefisiennya adalah \\(\\frac{16}{2} = 8\\).",
    },
    {
      nomor: 14,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(x+2)^2}{(2x-1)(x+3)}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 1,
      explanation:
        "Pembilang: \\(1x^2\\). Penyebut: \\(2x \\cdot x = 2x^2\\). Hasil: \\(\\frac{1}{2} = 0.5\\).",
    },
    {
      nomor: 15,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(3x-2)(x+4)}{x(x-5)}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 2,
      explanation:
        "Pembilang: \\(3x^2\\). Penyebut: \\(x^2\\). Hasil: \\(\\frac{3}{1} = 3\\).",
    },
    {
      nomor: 16,
      text: "\\(\\lim_{x \\to \\infty} \\frac{x^2 + 1}{(2x-1)^2}\\)",
      options: [
        { label: "0.25" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
      ],
      answer: 0,
      explanation:
        "Pembilang: \\(1x^2\\). Penyebut: \\((2x)^2 = 4x^2\\). Hasil: \\(\\frac{1}{4} = 0.25\\).",
    },
    {
      nomor: 17,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(x^2+1)(x-3)}{x^3 + 2x}\\)",
      options: [
        { label: "-3" },
        { label: "0" },
        { label: "1" },
        { label: "3" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 2,
      explanation:
        "Pembilang: \\(x^2 \\cdot x = x^3\\). Koefisien: \\(\\frac{1}{1} = 1\\).",
    },
    {
      nomor: 18,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(5x+2)(x^2-1)}{x^3 + 4}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "5" },
        { label: "10" },
        { label: "25" },
      ],
      answer: 2,
      explanation:
        "Pembilang: \\(5x \\cdot x^2 = 5x^3\\). Koefisien: \\(\\frac{5}{1} = 5\\).",
    },
    {
      nomor: 19,
      text: "\\(\\lim_{x \\to \\infty} \\frac{x^4}{(x^2+1)(2x^2-3)}\\)",
      options: [
        { label: "0" },
        { label: "0.5" },
        { label: "1" },
        { label: "2" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 1,
      explanation:
        "Penyebut: \\(x^2 \\cdot 2x^2 = 2x^4\\). Koefisien: \\(\\frac{1}{2} = 0.5\\).",
    },
    {
      nomor: 20,
      text: "\\(\\lim_{x \\to \\infty} \\frac{(2x-1)^3}{4x^3 + x}\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
      ],
      answer: 1,
      explanation:
        "Pembilang: \\((2x)^3 = 8x^3\\). Koefisien: \\(\\frac{8}{4} = 2\\).",
    },

    {
      nomor: 21,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{x^2 + 4x - 1} - \\sqrt{x^2 - 2x + 3})\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "6" },
      ],
      answer: 2,
      explanation:
        "Gunakan rumus \\(\\frac{b-q}{2\\sqrt{a}}\\): \\(\\frac{4 - (-2)}{2\\sqrt{1}} = \\frac{6}{2} = 3\\).",
    },
    {
      nomor: 22,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{4x^2 + 8x - 5} - \\sqrt{4x^2 - 4x + 1})\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 2,
      explanation:
        "Rumus: \\(\\frac{8 - (-4)}{2\\sqrt{4}} = \\frac{12}{4} = 3\\).",
    },
    {
      nomor: 23,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{9x^2 + 6x} - 3x + 1)\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
      ],
      answer: 2,
      explanation:
        "Bentuk \\((3x-1)\\) diubah ke \\(\\sqrt{(3x-1)^2} = \\sqrt{9x^2 - 6x + 1}\\). Hasil: \\(\\frac{6 - (-6)}{2\\sqrt{9}} = \\frac{12}{6} = 2\\).",
    },
    {
      nomor: 24,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{x^2 - 6x} - x - 3)\\)",
      options: [
        { label: "-6" },
        { label: "-3" },
        { label: "0" },
        { label: "3" },
        { label: "6" },
      ],
      answer: 0,
      explanation:
        "Bentuk: \\(\\sqrt{x^2 - 6x} - (x + 3) = \\sqrt{x^2 - 6x} - \\sqrt{x^2 + 6x + 9}\\). Hasil: \\(\\frac{-6 - 6}{2\\sqrt{1}} = -6\\).",
    },
    {
      nomor: 25,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{2x^2 + 10x} - \\sqrt{2x^2 + 2x})\\)",
      options: [
        { label: "2" },
        { label: "2\\(\\sqrt{2}\\)" },
        { label: "4" },
        { label: "8" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 1,
      explanation:
        "Rumus: \\(\\frac{10 - 2}{2\\sqrt{2}} = \\frac{8}{2\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}\\).",
    },
    {
      nomor: 26,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{x^2 + 5x + 2} - \\sqrt{x^2 - x + 4})\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 2,
      explanation:
        "Rumus: \\(\\frac{5 - (-1)}{2\\sqrt{1}} = \\frac{6}{2} = 3\\).",
    },
    {
      nomor: 27,
      text: "\\(\\lim_{x \\to \\infty} (2x - 1 - \\sqrt{4x^2 - 12x + 5})\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 1,
      explanation:
        "Ubah ke bentuk selisih akar: \\(\\sqrt{4x^2-4x+1} - \\sqrt{4x^2-12x+5}\\). Hasil: \\(\\frac{-4 - (-12)}{2\\sqrt{4}} = \\frac{8}{4} = 2\\).",
    },
    {
      nomor: 28,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{4x^2 + 12x} - (2x + 1))\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 1,
      explanation:
        "Ubah: \\(\\sqrt{4x^2 + 12x} - \\sqrt{4x^2 + 4x + 1}\\). Hasil: \\(\\frac{12 - 4}{2\\sqrt{4}} = \\frac{8}{4} = 2\\).",
    },
    {
      nomor: 29,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{x(x+8)} - x + 2)\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "6" },
        { label: "8" },
        { label: "10" },
      ],
      answer: 2,
      explanation:
        "Bentuk: \\(\\sqrt{x^2 + 8x} - (x - 2) = \\sqrt{x^2 + 8x} - \\sqrt{x^2 - 4x + 4}\\). Hasil: \\(\\frac{8 - (-4)}{2\\sqrt{1}} = 6\\).",
    },
    {
      nomor: 30,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{9x^2 - 1} - 3x + 5)\\)",
      options: [
        { label: "1" },
        { label: "3" },
        { label: "5" },
        { label: "7" },
        { label: "9" },
      ],
      answer: 2,
      explanation:
        "Bentuk: \\(\\sqrt{9x^2 - 1} - (3x - 5) = \\sqrt{9x^2 - 1} - \\sqrt{9x^2 - 30x + 25}\\). Hasil: \\(\\frac{0 - (-30)}{2\\sqrt{9}} = \\frac{30}{6} = 5\\).",
    },
    {
      nomor: 31,
      text: "\\(\\lim_{x \\to \\infty} \\frac{\\sqrt{x^2 + 4x}}{x - 1}\\)",
      options: [
        { label: "0" },
        { label: "1" },
        { label: "2" },
        { label: "4" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 1,
      explanation:
        "Koefisien pembilang: \\(\\sqrt{1} = 1\\). Koefisien penyebut: 1. Hasil: \\(1/1 = 1\\).",
    },
    {
      nomor: 32,
      text: "\\(\\lim_{x \\to \\infty} \\frac{\\sqrt{16x^2 + 1}}{2x + 5}\\)",
      options: [
        { label: "2" },
        { label: "4" },
        { label: "8" },
        { label: "16" },
        { label: "\\(\\infty\\)" },
      ],
      answer: 0,
      explanation:
        "Koefisien pembilang: \\(\\sqrt{16} = 4\\). Koefisien penyebut: 2. Hasil: \\(4/2 = 2\\).",
    },
    {
      nomor: 33,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{x^2 + 2x} - \\sqrt{x^2 - 8x})\\)",
      options: [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" },
      ],
      answer: 4,
      explanation:
        "Gunakan rumus: \\(\\frac{2 - (-8)}{2\\sqrt{1}} = \\frac{10}{2} = 5\\).",
    },
    {
      nomor: 34,
      text: "\\(\\lim_{x \\to \\infty} (5x - 2 - \\sqrt{25x^2 - 20x + 1})\\)",
      options: [
        { label: "-2" },
        { label: "-1" },
        { label: "0" },
        { label: "1" },
        { label: "2" },
      ],
      answer: 2,
      explanation:
        "Ubah ke \\(\\sqrt{25x^2 - 20x + 4} - \\sqrt{25x^2 - 20x + 1}\\). Hasil: \\(\\frac{-20 - (-20)}{2\\sqrt{25}} = 0\\).",
    },
    {
      nomor: 35,
      text: "\\(\\lim_{x \\to \\infty} (\\sqrt{4x^2 + x} - \\sqrt{4x^2 - 5x + 2})\\)",
      options: [
        { label: "1" },
        { label: "1.5" },
        { label: "2" },
        { label: "2.5" },
        { label: "3" },
      ],
      answer: 1,
      explanation:
        "Gunakan rumus: \\(\\frac{1 - (-5)}{2\\sqrt{4}} = \\frac{6}{4} = 1.5\\).",
    },
  ],
};
