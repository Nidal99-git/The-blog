// بيانات تجريبية أولية
let blogs = [
  { id: 1, title: "Frontend Tips", author: "Ali", createdAt: "2025-08-10T09:30:00Z" },
  { id: 2, title: "Travel Notes",  author: "Sara", createdAt: "2025-08-11T15:20:00Z" },
  { id: 3, title: "Tech News",     author: "Lina", createdAt: "2025-08-12T12:00:00Z" },
];

let posts = [
  { id: 1,  title: "Welcome to Frontend", content: "Hello world! ✨",        createdAt: "2025-08-11T10:00:00Z", blogId: 1 },
  { id: 2,  title: "CSS Grid Quickstart", content: "Grid in 5 minutes.",     createdAt: "2025-08-12T08:00:00Z", blogId: 1 },
  { id: 3,  title: "Stockholm Weekend",   content: "My fav places!",         createdAt: "2025-08-11T16:00:00Z", blogId: 2 },
  { id: 4,  title: "Packing Light",       content: "10 tips to carry less.", createdAt: "2025-08-12T09:30:00Z", blogId: 2 },
  { id: 5,  title: "JS Trends 2025",      content: "What’s hot this year.",  createdAt: "2025-08-12T14:00:00Z", blogId: 3 },
];

// تهيئة التخزين المحلي: نخزّن البيانات أول مرة، وبعدها نقرأ من localStorage إن وُجد
(function initStorage() {
  try {
    const savedBlogs = localStorage.getItem("blogs");
    const savedPosts = localStorage.getItem("posts");
    if (savedBlogs && savedPosts) {
      blogs = JSON.parse(savedBlogs);
      posts = JSON.parse(savedPosts);
    } else {
      localStorage.setItem("blogs", JSON.stringify(blogs));
      localStorage.setItem("posts", JSON.stringify(posts));
    }
  } catch (e) {
    // لو المتصفح مانع التخزين (وضع خاص مثلًا) بنشتغل بالذاكرة فقط
    console.warn("localStorage not available, working in-memory only.", e);
  }
})();

// دوال مساعدة لحفظ التغييرات
function saveBlogs() {
  try { localStorage.setItem("blogs", JSON.stringify(blogs)); } catch {}
}
function savePosts() {
  try { localStorage.setItem("posts", JSON.stringify(posts)); } catch {}
}
