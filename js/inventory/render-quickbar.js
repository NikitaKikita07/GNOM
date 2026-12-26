function InventoryRenderQuickbar() {
    const quickbar = document.getElementById("quickbar");
    if (!quickbar) return;
    quickbar.innerHTML = "";

    this.quickSlots.forEach((item, index) => {
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "quick-slot";
      slot.classList.toggle("selected", index === this.selectedQuickSlot);
      slot.classList.toggle("filled", Boolean(item));
      const itemName = item && typeof localizeItemName === "function" ? localizeItemName(item) : item?.name;
      const emptySlotText = typeof gameText === "function" ? gameText("пустой слот", "empty slot") : "пустой слот";
      slot.title = item ? `${index + 1}: ${itemName}` : `${index + 1}: ${emptySlotText}`;
      slot.setAttribute("aria-label", slot.title);
      slot.draggable = Boolean(item);
      this.enableDrop(slot, "quick", index);

      if (item) {
        slot.addEventListener("dragstart", event => {
          event.dataTransfer.setData("text/plain", JSON.stringify({ source: "quick", index }));
          event.dataTransfer.effectAllowed = "move";
        });
      }

      const number = document.createElement("span");
      number.className = "quick-slot-number";
      number.textContent = String(index + 1);
      slot.appendChild(number);

      const icon = document.createElement("span");
      icon.className = "quick-slot-icon";
      icon.textContent = item ? itemName.charAt(0).toUpperCase() : "+";
      slot.appendChild(icon);

      slot.addEventListener("click", () => this.selectQuickSlot(index));
      slot.addEventListener("contextmenu", event => {
        event.preventDefault();
        if (item) this.moveQuickItemToInventory(index, this.items.length);
      });
      quickbar.appendChild(slot);
    });

  }
