function InventoryEnableDrop(slot, target, index) {
    slot.addEventListener("dragover", event => event.preventDefault());
    slot.addEventListener("drop", event => {
      event.preventDefault();
      let payload;
      try {
        payload = JSON.parse(event.dataTransfer.getData("text/plain"));
      } catch {
        return;
      }

      if (target === "quick" && payload.source === "inventory") {
        this.moveInventoryItemToQuick(payload.index, index);
      } else if (target === "inventory" && payload.source === "quick") {
        this.moveQuickItemToInventory(payload.index, index);
      }
    });
  }
