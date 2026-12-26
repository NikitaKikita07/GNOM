function toggleLanguage() {
  gameLanguage = gameLanguage === "ru" ? "en" : "ru";
  writeLocalValue(LANGUAGE_KEY, gameLanguage);
  applyGameLanguage();
}
