const formTitle = document.getElementById("form-title");
const menuIdInput = document.getElementById("menu-id");
const cafeNameInput = document.getElementById("cafe-name");
const itemNameInput = document.getElementById("item-name");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const menuListDiv = document.getElementById("menu-list-admin");

async function loadAllMenuItems() {
  try {
    const res = await fetch("/api/menu/all");
    if (!res.ok) throw new Error("Failed to fetch menu items");
    const items = await res.json();

    menuListDiv.innerHTML = "";
    items.forEach(item => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "menu-item-admin";
      itemDiv.innerHTML = `
        <span>
          <strong>${item.cafe}</strong> - ${item.name} ($${item.price.toFixed(2)})
        </span>
        <div>
          <button class="edit-btn" data-id="${item.id}">Edit</button>
          <button class="delete-btn" data-id="${item.id}">Delete</button>
        </div>
      `;
      menuListDiv.appendChild(itemDiv);
    });
  } catch (error) {
    console.error("Error loading menu items:", error);
    menuListDiv.innerHTML = "<p>Could not load menu items.</p>";
  }
}

function clearForm() {
  formTitle.textContent = "Add New Menu Item";
  menuIdInput.value = "";
  cafeNameInput.value = "";
  itemNameInput.value = "";
  categoryInput.value = "";
  priceInput.value = "";
  saveBtn.textContent = "Save Item";
  cancelBtn.classList.add("hidden");
}

async function handleSave() {
  const id = menuIdInput.value;
  const isEditing = !!id;

  const body = {
    cafe: cafeNameInput.value,
    name: itemNameInput.value,
    category: categoryInput.value,
    price: parseFloat(priceInput.value),
  };

  if (!body.cafe || !body.name || !body.category || isNaN(body.price)) {
    alert("Please fill out all fields correctly.");
    return;
  }

  try {
    const url = isEditing ? `/api/menu/${id}` : "/api/menu";
    const method = isEditing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error(`Failed to ${isEditing ? 'update' : 'create'} item.`);

    clearForm();
    await loadAllMenuItems();
  } catch (error) {
    console.error("Save error:", error);
    alert("Could not save the item. Please try again.");
  }
}

async function handleEdit(id) {
  const res = await fetch(`/api/menu/all`); 
  const items = await res.json();
  const item = items.find(i => i.id === parseInt(id, 10));

  if (item) {
    formTitle.textContent = "Edit Menu Item";
    menuIdInput.value = item.id;
    cafeNameInput.value = item.cafe;
    itemNameInput.value = item.name;
    categoryInput.value = item.category;
    priceInput.value = item.price;
    saveBtn.textContent = "Update Item";
    cancelBtn.classList.remove("hidden");
    window.scrollTo(0, 0);
  }
}

async function handleDelete(id) {
  if (!confirm("Are you sure you want to delete this item?")) return;
  await fetch(`/api/menu/${id}`, { method: "DELETE" });
  await loadAllMenuItems();
}

saveBtn.addEventListener("click", handleSave);
cancelBtn.addEventListener("click", clearForm);
menuListDiv.addEventListener("click", (e) => {
  if (e.target.classList.contains("edit-btn")) handleEdit(e.target.dataset.id);
  if (e.target.classList.contains("delete-btn")) handleDelete(e.target.dataset.id);
});

window.onload = loadAllMenuItems;