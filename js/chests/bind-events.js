document.getElementById("chestCloseButton").addEventListener("click", closeChestUI);

chestModal.addEventListener("click", event => {
  if (event.target === chestModal) closeChestUI();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && chestModal.classList.contains("open")) {
    event.preventDefault();
    event.stopImmediatePropagation();
    closeChestUI();
  }
});

console.log("Chest system loaded.");
