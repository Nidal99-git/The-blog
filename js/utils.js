function getParam(name) {
  const usp = new URLSearchParams(window.location.search);
  return usp.get(name);
}

function formatDate(isoString) {
  try {
    const d = new Date(isoString);
    return d.toLocaleString();
  } catch { return isoString; }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
