function InventoryRender() {
    const grid = document.getElementById("inventoryGrid");
    if (!grid) return;
    grid.innerHTML = "";

    for (let i = 0; i < this.maxSlots; i++) {
      const slot = document.createElement("div");
      slot.className = "inv-slot";
      slot.dataset.inventoryIndex = String(i);
      this.enableDrop(slot, "inventory", i);
      const item = this.items[i];

      if (item) {
        slot.classList.add("filled");
        slot.draggable = true;
        const itemName = typeof localizeItemName === "function" ? localizeItemName(item) : item.name;
        const itemDescription = typeof localizeItemDescription === "function" ? localizeItemDescription(item) : item.desc;
        const dragHint = typeof gameText === "function" ? gameText("Перетащи в быстрый слот", "Drag to a quick slot") : "Перетащи в быстрый слот";
        slot.title = itemName + (itemDescription ? `\n${itemDescription}` : "") + `\n${dragHint}`;
        slot.addEventListener("dragstart", event => {
          event.dataTransfer.setData("text/plain", JSON.stringify({ source: "inventory", index: i }));
          event.dataTransfer.effectAllowed = "move";
        });

        const icon = document.createElement("div");
        icon.className = "inv-icon";
        icon.textContent = itemName.charAt(0).toUpperCase();
        slot.appendChild(icon);

        const label = document.createElement("div");
        label.className = "inv-label";
        label.textContent = itemName;
        slot.appendChild(label);

        slot.addEventListener("click", () => this.use(i));
      } else {
        slot.classList.add("empty");
      }
      grid.appendChild(slot);
    }

    this.renderQuickbar();
  }
