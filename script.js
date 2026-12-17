// Keyword rules. "strong" words are worth 3 points, "normal" words 1 point.
const RULES = {
  Internship: {
    strong: ["internship", "intern", "stipend", "placement", "trainee"],
    normal: ["apply", "application", "resume", "cv", "job", "career",
             "hiring", "vacancy", "fresher", "interview"]
  },
  Partnership: {
    strong: ["partnership", "partner", "collaboration", "collaborate",
             "sponsor", "sponsorship", "tie-up", "mou"],
    normal: ["proposal", "alliance", "vendor", "business", "joint"]
  },
  Event: {
    strong: ["event", "hackathon", "workshop", "webinar", "seminar",
             "conference", "meetup", "fest"],
    normal: ["register", "registration", "venue", "schedule", "competition",
             "ticket", "speaker"]
  },
  Tech: {
    strong: ["bug", "error", "software", "server", "database", "code",
             "coding", "programming", "api"],
    normal: ["website", "web", "app", "login", "password", "crash", "python",
             "java", "javascript", "html", "css", "developer", "network",
             "install"]
  }
};

const form = document.getElementById("query-form");
const input = document.getElementById("query-input");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");
const categoryTag = document.getElementById("category");
const matchesText = document.getElementById("matches");
const scoresList = document.getElementById("scores");
const historyBody = document.getElementById("history");
const emptyHistory = document.getElementById("empty-history");

// Match whole words only, allowing a plural ending ("events", "bugs").
function containsKeyword(text, keyword) {
  const pattern = new RegExp("\\b" + keyword + "(s|es)?\\b", "i");
  return pattern.test(text);
}

function classify(text) {
  const results = Object.entries(RULES).map(([category, words]) => {
    const strong = words.strong.filter(k => containsKeyword(text, k));
    const normal = words.normal.filter(k => containsKeyword(text, k));
    return {
      category,
      score: strong.length * 3 + normal.length,
      matched: [...strong, ...normal]
    };
  });

  // Highest score wins. On a tie, the order in RULES decides.
  results.sort((a, b) => b.score - a.score);
  const best = results[0];

  return {
    category: best.score > 0 ? best.category : "General",
    matched: best.score > 0 ? best.matched : [],
    scores: results
  };
}

function showResult(result) {
  categoryTag.textContent = result.category;
  categoryTag.className = "tag " + result.category.toLowerCase();

  matchesText.textContent = result.matched.length
    ? "Matched keywords: " + result.matched.join(", ")
    : "No keywords matched, so it is tagged as General.";

  scoresList.innerHTML = "";
  result.scores.forEach(item => {
    const li = document.createElement("li");
    const name = document.createElement("span");
    const score = document.createElement("span");
    name.textContent = item.category;
    score.textContent = item.score + " point(s)";
    li.append(name, score);
    scoresList.appendChild(li);
  });

  resultBox.hidden = false;
}

function addToHistory(query, category) {
  const row = document.createElement("tr");
  const queryCell = document.createElement("td");
  const categoryCell = document.createElement("td");
  const tag = document.createElement("span");

  queryCell.textContent = query; // textContent prevents HTML injection
  tag.textContent = category;
  tag.className = "tag " + category.toLowerCase();
  categoryCell.appendChild(tag);

  row.append(queryCell, categoryCell);
  historyBody.prepend(row);
  emptyHistory.hidden = true;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const query = input.value.trim();

  if (!query) {
    errorBox.textContent = "Please enter a query first.";
    resultBox.hidden = true;
    return;
  }

  errorBox.textContent = "";
  const result = classify(query);
  showResult(result);
  addToHistory(query, result.category);
});

document.getElementById("clear-btn").addEventListener("click", () => {
  input.value = "";
  errorBox.textContent = "";
  resultBox.hidden = true;
  input.focus();
});

document.querySelectorAll(".example").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.textContent;
    form.requestSubmit();
  });
});