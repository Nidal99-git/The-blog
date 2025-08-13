document.addEventListener("DOMContentLoaded", () => {
  const blogId = Number(getParam("id"));
  const blog = blogs.find(b => b.id === blogId);

  const titleEl = document.getElementById("blog-title");
  const metaEl = document.getElementById("blog-meta");
  const postsWrap = document.getElementById("posts");
  const emptyEl = document.getElementById("empty");

  if (!blog) {
    titleEl.textContent = "Blogg hittades inte";
    document.getElementById("posts-section").style.display = "none";
    return;
  }

  titleEl.textContent = blog.title;
  metaEl.textContent = `Författare: ${blog.author} • Skapad: ${formatDate(blog.createdAt)}`;

  function render() {
    // أعد قراءة posts من التخزين حتى تكون الحالة محدثة
    try { posts = JSON.parse(localStorage.getItem("posts")) || posts; } catch {}
    postsWrap.innerHTML = "";

    const list = posts
      .filter(p => p.blogId === blogId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (list.length === 0) {
      emptyEl.style.display = "block";
      return;
    }
    emptyEl.style.display = "none";

    list.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3><a class="back" href="post.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.title)}</a></h3>
        <div class="meta">Skapad: ${formatDate(p.createdAt)}</div>
        <p>${escapeHtml(p.content)}</p>
        <div style="margin-top: 8px;">
          <a class="btn" href="post.html?id=${encodeURIComponent(p.id)}">Öppna</a>
          <button class="btn btn-danger" data-del="${p.id}">Ta bort</button>
        </div>
      `;
      postsWrap.appendChild(card);
    });
  }

  // حذف مقال من المدونة
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del]");
    if (!btn) return;
    const postId = Number(btn.dataset.del);
    if (!Number.isFinite(postId)) return;

    if (confirm("Är du säker att du vill ta bort inlägget?")) {
      posts = posts.filter(p => p.id !== postId); // Array.prototype.filter
      savePosts(); // حفظ التغيير
      render();    // إعادة الرسم
    }
  });

  render();
});
