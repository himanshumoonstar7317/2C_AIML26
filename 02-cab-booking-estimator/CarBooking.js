const historyList = document.getElementById("history");
const fareEl = document.getElementById("fare");

function bookCab() {
  const km = Number(document.getElementById("km").value);
  const rate = Number(document.getElementById("cabType").value);
  const label = document.getElementById("cabType").selectedOptions[0].text;
  if (km <= 0) return (fareEl.textContent = "KM 0 se zyada hona chahiye.");

  const total = 50 + km * rate; // ₹50 base fare
  fareEl.textContent = `Estimated Fare: ₹${total}`;

  const li = document.createElement("li");
  li.textContent = `${label} — ${km} km — ₹${total}`;
  historyList.prepend(li);
}