function chestText(russian, english) {
  return typeof gameText === "function" ? gameText(russian, english) : russian;
}
