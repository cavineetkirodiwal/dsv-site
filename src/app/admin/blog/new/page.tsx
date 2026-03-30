import fs from 'fs';
import path from 'path';
import { redirect } from 'next/navigation';

export default async function NewBlogPage() {
  const addBlog = async (formData: FormData) => {
    "use server";
    
    const title = formData.get("title") as string;
    const desc = formData.get("desc") as string;
    const tag = formData.get("tag") as string;
    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    const filePath = path.join(process.cwd(), 'src', 'data', 'blogs.json');
    
    let blogs = [];
    try {
      const fileData = fs.readFileSync(filePath, 'utf8');
      blogs = JSON.parse(fileData);
    } catch (err) {
      console.error("Error reading blogs.json during update:", err);
    }

    const newBlog = {
      id: blogs.length > 0 ? Math.max(...blogs.map((b: any) => b.id)) + 1 : 1,
      title,
      desc,
      tag,
      date
    };

    blogs.unshift(newBlog); // Add to the beginning

    try {
      fs.writeFileSync(filePath, JSON.stringify(blogs, null, 2), 'utf8');
    } catch (err) {
      console.error("Error writing blogs.json:", err);
    }

    return redirect("/admin/blog");
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2rem" }}>
        <a href="/admin/blog" style={{ color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>← Back to Blogs</a>
        <h1 style={{ marginTop: "1rem" }}>Create New Blog Post</h1>
      </div>

      <div className="glass-card" style={{ padding: "3rem" }}>
        <form action={addBlog} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="title" style={{ fontWeight: "600" }}>Blog Title</label>
            <input
              id="title"
              name="title"
              type="text"
              required
              placeholder="e.g. 7 SEO Mistakes You Must Avoid"
              style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="tag" style={{ fontWeight: "600" }}>Category / Tag</label>
            <input
              id="tag"
              name="tag"
              type="text"
              required
              placeholder="e.g. SEO, Marketing, Strategy"
              style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="desc" style={{ fontWeight: "600" }}>Short Description</label>
            <textarea
              id="desc"
              name="desc"
              rows={4}
              required
              placeholder="A brief summary that appears on the blog index page..."
              style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)", resize: "vertical" }}
            />
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button type="submit" className="btn btn-primary" style={{ padding: "0.75rem 2rem" }}>
              Publish Blog Post
            </button>
            <a href="/admin/blog" className="btn" style={{ padding: "0.75rem 2rem", background: "rgba(0,0,0,0.05)", border: "none" }}>
              Cancel
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
