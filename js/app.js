(() => {
  const gameBody = document.querySelector(".game-body");
  const home = document.getElementById("home");
  const categories = document.getElementById("categories");
  const categoryButtons = categories.querySelectorAll("[data-category]");
  const nameInput = document.getElementById("player-name");
  const startButton = document.getElementById("start-game");
  const menu = document.getElementById("screen-menu");
  const menuToggle = document.getElementById("menu-toggle");
  const categoryMessage = document.getElementById("category-message");

  const questionScreen = document.getElementById("question");
  const resultsScreen = document.getElementById("results");
  const questionTitle = document.getElementById("question-title");
  const questionCategory = document.getElementById("question-category");
  const categorySprite = document.getElementById("category-sprite");
  const roundPlayer = document.getElementById("round-player");
  const questionCount = document.getElementById("question-count");
  const progress = document.getElementById("question-progress");
  const options = document.getElementById("question-options");
  const optionsLegend = options.querySelector("legend");
  const answerHint = document.getElementById("answer-hint");
  const previous = document.getElementById("previous-question");
  const next = document.getElementById("next-question");
  const replay = document.getElementById("replay-game");
  const completionPlayer = document.getElementById("completion-player");
  const completionDetail = document.getElementById("completion-detail");
  const letters = "ABCD";

  let playerName = "";
  let round = null;

  setRoundScreenVisible(questionScreen, false);
  setRoundScreenVisible(resultsScreen, false);

  function setMenuOpen(open) {
    menu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  function setRoundScreenVisible(screen, visible) {
    screen.hidden = !visible;
    // El display del CSS de la pantalla final pot prevaldre sobre hidden.
    screen.style.display = visible ? "" : "none";
  }

  function showScreen(screen) {
    home.hidden = screen !== home;
    categories.hidden = screen !== categories;
    setRoundScreenVisible(questionScreen, screen === questionScreen);
    setRoundScreenVisible(resultsScreen, screen === resultsScreen);
    gameBody.dataset.view = screen.id;
    setMenuOpen(false);

    const heading = document.getElementById(screen.getAttribute("aria-labelledby"));
    heading.tabIndex = -1;
    heading.focus();
  }

  function enterGame() {
    const result = validaNom(nameInput.value, nameInput.maxLength);
    nameInput.setCustomValidity(result.error || "");

    if (result.error) {
      nameInput.reportValidity();
      return;
    }

    playerName = result.nom;
    nameInput.value = playerName;
    showScreen(categories);
  }

  function startRound(nom, categoria, partida, button) {
    const label = button.querySelector("strong").innerText.replace(/\s+/g, " ").trim();

    round = {
      nom,
      categoria,
      partida,
      button,
      label,
      answers: Array(partida.preguntes.length).fill(null),
    };

    categoryMessage.textContent = "";
    roundPlayer.textContent = nom;
    questionCategory.textContent = label;
    categorySprite.className = button.querySelector(".sprite").className;
    progress.max = partida.preguntes.length;

    showQuestion();
    showScreen(questionScreen);
  }

  function createOption(text, index) {
    const label = document.createElement("label");
    label.className = "answer pixel-panel";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "round-answer";
    input.value = String(index);
    input.checked = round.answers[round.partida.index] === index;

    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = letters[index];
    letter.setAttribute("aria-hidden", "true");

    const answer = document.createElement("span");
    answer.className = "answer-text";
    answer.textContent = text;

    const mark = document.createElement("span");
    mark.className = "selection-mark";
    mark.textContent = "✓";
    mark.setAttribute("aria-hidden", "true");

    label.append(input, letter, answer, mark);
    return label;
  }

  function updateSelection() {
    const answer = round.answers[round.partida.index];
    const answered = answer !== null;

    for (const input of options.querySelectorAll("input")) {
      input.parentElement.classList.toggle("is-selected", input.checked);
    }

    progress.value = round.answers.filter((value) => value !== null).length;
    next.disabled = !answered;
    answerHint.textContent = answered
      ? `Has triat l'opció ${letters[answer]}.`
      : "Tria una resposta per continuar.";
  }

  function showQuestion() {
    const { index, preguntes: questions } = round.partida;
    const question = questions[index];

    questionTitle.textContent = question.pregunta;
    questionCount.textContent = `${index + 1} / ${questions.length}`;
    options.replaceChildren(optionsLegend, ...question.opcions.map(createOption));
    previous.disabled = index === 0;
    next.textContent = index === questions.length - 1 ? "Veure resultat" : "Següent";
    updateSelection();
  }

  function showResults() {
    const questions = round.partida.preguntes;
    const correct = questions.filter(
      (question, index) => question.correcta === round.answers[index]
    ).length;

    completionPlayer.textContent = round.nom;
    completionDetail.textContent = `${round.label} · ${correct} de ${questions.length} correctes`;
    showScreen(resultsScreen);
  }

  options.addEventListener("change", (event) => {
    const input = event.target;
    if (questionScreen.hidden || input.name !== "round-answer" || !input.checked) return;

    round.answers[round.partida.index] = Number(input.value);
    updateSelection();
  });

  previous.addEventListener("click", () => {
    if (questionScreen.hidden || previous.disabled) return;

    round.partida.index -= 1;
    showQuestion();
    questionTitle.focus();
  });

  next.addEventListener("click", () => {
    if (questionScreen.hidden || next.disabled) return;

    if (round.partida.index === round.partida.preguntes.length - 1) {
      showResults();
      return;
    }

    round.partida.index += 1;
    showQuestion();
    questionTitle.focus();
  });

  replay.addEventListener("click", () => {
    if (resultsScreen.hidden) return;
    const { nom, categoria, button } = round;
    startRound(nom, categoria, preparaPartida(preguntes, categoria), button);
  });

  startButton.addEventListener("click", enterGame);
  nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
  nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      enterGame();
    }
  });

  document.querySelectorAll("[data-screen]").forEach((button) => {
    if (button === startButton) return;

    button.addEventListener("click", () => {
      if (button.dataset.screen === "home") {
        showScreen(home);
      } else if (button.dataset.screen === "categories") {
        if (playerName) showScreen(categories);
        else enterGame();
      }
    });
  });

  document.querySelector(".brand").addEventListener("click", (event) => {
    event.preventDefault();
    showScreen(home);
  });

  menuToggle.addEventListener("click", () => setMenuOpen(menu.hidden));

  categories.addEventListener("partida:preparada", (event) => {
    const { nom, categoria, partida } = event.detail;
    const button = Array.from(categoryButtons).find((option) => option.dataset.category === categoria);
    startRound(nom, categoria, partida, button);
  });

  categoryButtons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      if (!playerName || categories.hidden) return;

      const categoria = button.dataset.category;
      const partida = preparaPartida(preguntes, categoria);
      if (!partida) {
        categoryMessage.textContent = "Aquesta categoria encara no té preguntes disponibles.";
        return;
      }

      categoryButtons.forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
      });
      categories.dispatchEvent(new CustomEvent("partida:preparada", {
        bubbles: true,
        detail: { nom: playerName, categoria, partida }
      }));
    });
  });
})();
