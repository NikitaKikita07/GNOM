function serializeChestContent(content) {
  if (content?.id === "stored") {
    return { id: "stored", item: serializeItem(content.item) };
  }
  return { ...content };
}
