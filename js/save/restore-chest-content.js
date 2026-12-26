function restoreChestContent(content) {
  if (content?.id === "stored") {
    return { id: "stored", item: restoreItem(content.item) };
  }
  return { ...content };
}
