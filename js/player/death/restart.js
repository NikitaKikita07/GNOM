function restartGameAfterDeath() {
  if (document.querySelector(".death-screen")) return;

  removeLocalValue(SAVE_KEY);

  const overlay = document.createElement("div");
  overlay.className = "death-screen";
  overlay.setAttribute("role", "alertdialog");
  overlay.setAttribute("aria-live", "assertive");
  overlay.innerHTML = `
    <section class="death-screen__card">
      <h1>${gameText("Ты погиб", "You died")}</h1>
      <p>${gameText("Нажми, чтобы начать заново.", "Choose when to start again.")}</p>
      <button class="death-screen__respawn" type="button">
        ${gameText("Возродиться", "Respawn")}
      </button>
    </section>
  `;
  document.body.appendChild(overlay);

  overlay.querySelector(".death-screen__respawn").addEventListener("click", () => {
    window.location.reload();
  });
}
