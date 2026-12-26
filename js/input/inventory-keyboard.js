document.addEventListener("keydown", event => {
    if (document.getElementById("gameMenu")?.classList.contains("open")) return;
    if (event.code === "KeyE" && !event.repeat && !document.getElementById("chestModal")?.classList.contains("open")) {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      event.preventDefault();
      inventory.toggle();
    }

    if (/^[1-3]$/.test(event.key) && !event.repeat && !document.getElementById("chestModal")?.classList.contains("open")) {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      event.preventDefault();
      inventory.selectQuickSlot(Number(event.key) - 1);
    }

    if (event.code === "Space" && !event.repeat && !document.getElementById("chestModal")?.classList.contains("open")) {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      event.preventDefault();
      inventory.useQuickSlot();
    }

    if (event.key === "Escape" && inventory.isOpen) inventory.close();
  });
