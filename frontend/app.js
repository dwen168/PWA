async function loadCafes() {
  const res = await fetch("/api/cafes");
  const cafes = await res.json();

  const container = document.getElementById("cafes");
  container.innerHTML = "";

  cafes.forEach((cafe) => {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.textContent = cafe;
    tile.onclick = () => loadMenu(cafe);
    container.appendChild(tile);
  });
}

async function loadMenu(cafe) {
  const res = await fetch(`/api/menu?cafe=${encodeURIComponent(cafe)}`);
  const items = await res.json();

  document.getElementById("cafes").classList.add("hidden");
  document.getElementById("menu").classList.remove("hidden");
  document.getElementById("cafe-name").textContent = cafe;

  const list = document.getElementById("menu-list");
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${item.name}</strong> (${item.category}) - $${item.price.toFixed(
      2
    )}`;
    list.appendChild(li);
  });
}

document.getElementById("back-btn").onclick = () => {
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("cafes").classList.remove("hidden");
};

function addAdminButton() {
  const header = document.querySelector("header");
  if (header) {
    const adminButton = document.createElement("a");
    adminButton.href = "/admin.html";
    adminButton.textContent = "Admin Login";
    adminButton.className = "admin-btn"; 
    header.appendChild(adminButton);
  }
}

loadCafes();
addAdminButton();
