document.addEventListener("DOMContentLoaded", () => {
  const postId = Number(getParam("id"));
  const post = posts.find(p => p.id === postId);

  const titleEl = document.getElementById("post-title");
  const metaEl = document.getElementById("post-meta");
  const contentEl = document.getElementById("post-content");
  const backEl = document.getElementById("back");

  if (!post) {
    titleEl.textContent = "Inlägg hittades inte";
    contentEl.textContent = "Det här inlägget finns inte.";
    return;
  }

  // حدّد رابط الرجوع إلى صفحة المدونة
  const parentBlog = blogs.find(b => b.id === post.blogId);
  if (parentBlog) backEl.href = `blog.html?id=${encodeURIComponent(parentBlog.id)}`;

  titleEl.textContent = post.title;
  metaEl.textContent = `Skapad: ${formatDate(post.createdAt)} • Blogg: ${parentBlog ? parentBlog.title : "—"}`;
  contentEl.textContent = post.content;
});
