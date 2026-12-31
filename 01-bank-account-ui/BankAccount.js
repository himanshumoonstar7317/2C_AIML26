let balance = Number(localStorage.getItem("bank_balance") || 1000);
const balanceEl = document.getElementById("balance");
const msgEl = document.getElementById("msg");

function render() {
  balanceEl.textContent = balance.toFixed(2);
  localStorage.setItem("bank_balance", String(balance));
}

function deposit() {
  const amt = Number(document.getElementById("amount").value);
  if (amt <= 0) return (msgEl.textContent = "Valid amount daalo.");
  balance += amt;
  msgEl.textContent = `₹${amt} deposit ho gaya.`;
  render();
}

function withdraw() {
  const amt = Number(document.getElementById("amount").value);
  if (amt <= 0 || amt > balance) return (msgEl.textContent = "Insufficient ya invalid amount.");
  balance -= amt;
  msgEl.textContent = `₹${amt} withdraw ho gaya.`;
  render();
}

render();