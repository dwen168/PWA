const params = new URLSearchParams(window.location.search);
const cafeName = params.get("name");

document.getElementById("cafe-name").textContent = cafeName;
document.getElementById("back-btn").onclick = () => (window.location.href = "/");

async function loadMenu() {
  const category = document.getElementById("category").value;
  const url = category
    ? `/api/menu?cafe=${encodeURIComponent(cafeName)}&category=${category}`
    : `/api/menu?cafe=${encodeURIComponent(cafeName)}`;

  const res = await fetch(url);
  const data = await res.json();

  const menuDiv = document.getElementById("menu");
  if (data.length === 0) {
    menuDiv.innerHTML = "<p>No items found.</p>";
    return;
  }

  menuDiv.innerHTML = data.map(item => `
    <div class="menu-item">
      <strong>${item.name}</strong> (${item.category}) - $${item.price.toFixed(2)}
    </div>
  `).join("");
}

document.getElementById("searchBtn").addEventListener("click", loadMenu);
window.onload = loadMenu;
