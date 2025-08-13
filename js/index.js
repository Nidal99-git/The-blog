document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.getElementById("blogs");
  wrap.innerHTML = "";

  blogs
    .slice() // نسخة حتى لا نغيّر الأصل
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach(b => {
      const a = document.createElement("a");
      a.className = "card";
      a.href = `blog.html?id=${encodeURIComponent(b.id)}`;
      a.innerHTML = `
        <h3>${escapeHtml(b.title)}</h3>
        <div class="meta">Författare: ${escapeHtml(b.author)}</div>
        <div class="meta">Skapad: ${formatDate(b.createdAt)}</div>
      `;
      wrap.appendChild(a);
    });
});
