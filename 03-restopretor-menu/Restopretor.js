const items = [
  { name: "Paneer Tikka", price: 240 },
  { name: "Dal Makhani", price: 190 },
  { name: "Garlic Naan", price: 60 }
];
let subtotal = 0;

const menuEl = document.getElementById("menu");
items.forEach((item) => {
  const row = document.createElement("div");
  row.className = "item";
  row.innerHTML = `<span>${item.name} (₹${item.price})</span><button>Add</button>`;
  row.querySelector("button").onclick = () => {
    subtotal += item.price;
    const gst = subtotal * 0.05;
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("total").textContent = (subtotal + gst).toFixed(2);
  };
  menuEl.appendChild(row);
});