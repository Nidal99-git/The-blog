// قراءة معامل من الـ URL مثل ?id=3
function getParam(name) {
  const usp = new URLSearchParams(window.location.search);
  return usp.get(name);
}

// تنسيق التاريخ لعرضه حسب لغة المتصفح
function formatDate(isoString) {
  try {
    const d = new Date(isoString);
    return d.toLocaleString(); // تاريخ + وقت
  } catch { return isoString; }
}

// حماية بسيطة للنص (لو لاحقًا جبت مدخلات من المستخدم)
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
