function startGnomBlink() {
  const gnom = document.getElementById("player");
  if (!gnom) return;

  setInterval(() => {
    gnom.style.backgroundImage = `url("${gnomClosedEyes}")`;

    setTimeout(() => {
      gnom.style.backgroundImage = `url("${gnomOpenEyes}")`;
    }, 150);
  }, 1000);
}
