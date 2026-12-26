(function initInventoryUI() {
const panel = document.createElement("aside");
panel.id = "inventoryPanel";
panel.innerHTML = `
    <div class="inv-header">
      <span class="inv-title" id="invTitle">🎒 ИНВЕНТАРЬ</span>
      <button class="inv-close" id="invCloseBtn">✕</button>
    </div>
    <div class="inventory-grid" id="inventoryGrid"></div>
  `;
document.body.appendChild(panel);
const quickbar = document.createElement("nav");
quickbar.id = "quickbar";
quickbar.setAttribute("aria-label", "Быстрые слоты: клавиши 1, 2 и 3");
document.body.appendChild(quickbar);
const toggleButton = document.createElement("button");
toggleButton.id = "invToggleBtn";
toggleButton.title = "Инвентарь (E / У)";
toggleButton.textContent = "🎒";
toggleButton.addEventListener("click", () => inventory.toggle());
document.body.appendChild(toggleButton);
document.getElementById("invCloseBtn").addEventListener("click", () => inventory.close());
inventory.render();
})();
