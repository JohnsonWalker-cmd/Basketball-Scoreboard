

const displays = {
  home: document.getElementById("current-scoreLeft"),
  guest: document.getElementById("current-scoreRight"),
};
const scores = { home: 0, guest: 0 };

function setScore(team, score) {
  scores[team] = score;
  displays[team].textContent = score;
}

function addPoints(team, points) {
  setScore(team, scores[team] + points);
}

function clearScores() {
  setScore("home", 0);
  setScore("guest", 0);
}