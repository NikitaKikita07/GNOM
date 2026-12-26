function writeLocalValue(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error("Browser storage is unavailable:", error);
    return false;
  }
}

function removeLocalValue(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error("Browser storage is unavailable:", error);
    return false;
  }
}
