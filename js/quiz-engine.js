// Engine sederhana untuk render soal dan menghitung skor
// Menggunakan struktur data dari window.quizData di data-soal.js
// Mendukung LaTeX: \( ... \) inline, \[ ... \] display (perlu KaTeX)

window.QuizEngine = (function () {
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function renderLatexInto(container, str) {
    if (!str || typeof str !== "string") return;
    if (typeof window.katex === "undefined") {
      container.textContent = str;
      return;
    }
    var s = str;
    // LaTeX "mentah" (mis. \begin{aligned}...\end{aligned}) tanpa \( \) atau \[ \]
    if (
      s.indexOf("\\(") === -1 &&
      s.indexOf("\\[") === -1 &&
      /^\s*\\/.test(s)
    ) {
      var rawSpan = document.createElement("span");
      rawSpan.className = "quiz-math-display";
      try {
        window.katex.render(s.trim(), rawSpan, {
          throwOnError: false,
          displayMode: true,
        });
      } catch (e) {
        rawSpan.textContent = s;
      }
      container.appendChild(rawSpan);
      return;
    }
    var pos = 0;
    while (pos < s.length) {
      var i1 = s.indexOf("\\(", pos);
      var i2 = s.indexOf("\\[", pos);
      if (i1 === -1 && i2 === -1) {
        if (pos < s.length) {
          var textNode = document.createTextNode(s.slice(pos));
          container.appendChild(textNode);
        }
        break;
      }
      var useDisplay = i2 >= 0 && (i1 < 0 || i2 < i1);
      var startDelim = useDisplay ? "\\[" : "\\(";
      var endDelim = useDisplay ? "\\]" : "\\)";
      var start = useDisplay ? i2 : i1;
      if (start > pos) {
        var textNode = document.createTextNode(s.slice(pos, start));
        container.appendChild(textNode);
      }
      var end = s.indexOf(endDelim, start);
      if (end === -1) {
        var textNode = document.createTextNode(s.slice(start));
        container.appendChild(textNode);
        break;
      }
      var latex = s.slice(start + startDelim.length, end);
      var span = document.createElement("span");
      span.className = useDisplay ? "quiz-math-display" : "quiz-math-inline";
      try {
        window.katex.render(latex, span, {
          throwOnError: false,
          displayMode: useDisplay,
        });
      } catch (e) {
        span.textContent = latex;
      }
      container.appendChild(span);
      pos = end + endDelim.length;
    }
  }

  function renderQuestion(container, question, index) {
    const wrapper = document.createElement("div");
    wrapper.className = "quiz-question";

    const header = document.createElement("div");
    header.className = "quiz-question-header";

    const textEl = document.createElement("div");
    textEl.className = "quiz-question-text";
    renderLatexInto(textEl, question.text);

    const indexEl = document.createElement("div");
    indexEl.className = "quiz-question-index";
    indexEl.textContent = "Soal " + (index + 1);

    header.appendChild(textEl);
    header.appendChild(indexEl);

    const optionsEl = document.createElement("div");
    optionsEl.className = "quiz-options";

    const letters = "ABCDE";
    question.options.forEach(function (opt, optIndex) {
      const label = document.createElement("label");
      label.className = "quiz-option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "q-" + index;
      input.value = String(optIndex);

      label.appendChild(input);

      const span = document.createElement("span");
      span.className = "quiz-option-letter";
      span.textContent = letters[optIndex] + ".";
      label.appendChild(span);

      const textSpan = document.createElement("span");
      textSpan.className = "quiz-option-text";
      renderLatexInto(textSpan, opt.label);
      label.appendChild(textSpan);

      optionsEl.appendChild(label);
    });

    const explainEl = document.createElement("div");
    explainEl.className = "quiz-explanation";
    explainEl.style.display = "none";
    // Pembahasan di-render saat ditampilkan (setelah "Hitung Nilai") agar LaTeX terlayout benar

    wrapper.appendChild(header);
    wrapper.appendChild(optionsEl);
    wrapper.appendChild(explainEl);

    container.appendChild(wrapper);
  }

  function createQuiz(container, questions, options) {
    const opts = options || {};
    const state = {
      container: container,
      questions: questions,
      questionEls: [],
    };

    container.innerHTML = "";
    questions.forEach(function (q, idx) {
      renderQuestion(container, q, idx);
    });

    state.questionEls = Array.prototype.slice.call(
      container.querySelectorAll(".quiz-question"),
    );

    function check(resultEl) {
      let correctCount = 0;

      state.questionEls.forEach(function (qEl, index) {
        const qData = questions[index];
        const optionsNodes = qEl.querySelectorAll(".quiz-option");
        const explainEl = qEl.querySelector(".quiz-explanation");

        let selectedIndex = null;
        optionsNodes.forEach(function (optLabel) {
          const input = optLabel.querySelector("input");
          optLabel.classList.remove("correct", "incorrect");
          if (input.checked) {
            selectedIndex = parseInt(input.value, 10);
          }
        });

        const correctIndex =
          typeof qData.answer === "boolean"
            ? qData.answer
              ? 0
              : 1
            : qData.answer;
        const isCorrect = selectedIndex === correctIndex;
        if (isCorrect) {
          correctCount++;
        }

        if (selectedIndex !== null) {
          optionsNodes.forEach(function (optLabel) {
            const input = optLabel.querySelector("input");
            const optIndex = parseInt(input.value, 10);
            if (optIndex === correctIndex && isCorrect) {
              optLabel.classList.add("correct");
            } else if (input.checked && !isCorrect) {
              optLabel.classList.add("incorrect");
            }
          });
        }

        if (opts.showExplanationOnCheck && explainEl) {
          explainEl.innerHTML = "";
          renderLatexInto(explainEl, qData.explanation || "");
          explainEl.style.display = "block";
        }
      });

      const total = questions.length;
      const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;

      if (resultEl) {
        resultEl.textContent =
          "Jawaban benar: " +
          correctCount +
          " dari " +
          total +
          " soal (Nilai: " +
          score +
          ").";
      }

      return score;
    }

    function reset(resultEl) {
      state.questionEls.forEach(function (qEl) {
        const optionsNodes = qEl.querySelectorAll(".quiz-option");
        const explainEl = qEl.querySelector(".quiz-explanation");

        optionsNodes.forEach(function (optLabel) {
          const input = optLabel.querySelector("input");
          input.checked = false;
          optLabel.classList.remove("correct", "incorrect");
        });

        if (explainEl) {
          explainEl.style.display = "none";
        }
      });

      if (resultEl) {
        resultEl.textContent = "";
      }
    }

    return {
      check: check,
      reset: reset,
    };
  }

  return {
    createQuiz: createQuiz,
  };
})();
