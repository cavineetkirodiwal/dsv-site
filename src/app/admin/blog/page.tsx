import fs from 'fs';
import path from 'path';
import Link from 'next/link';

export default async function AdminBlogPage() {
  const filePath = path.join(process.cwd(), 'src', 'data', 'blogs.json');
  let blogs = [];
  try {
    const fileData = fs.readFileSync(filePath, 'utf8');
    blogs = JSON.parse(fileData);
  } catch (err) {
    console.error("Error reading blogs.json:", err);
  }

  return (
    <div className="blog-admin-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1>Manage Blogs</h1>
          <p style={{ color: 'var(--text-muted)' }}>Create and edit your SEO articles.</p>
        </div>
        <Link href="/admin/blog/new" className="btn btn-primary">
          <i className="fas fa-plus"></i> Add New Blog
        </Link>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', textAlign: 'left' }}>
              <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Title</th>
              <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Category/Tag</th>
              <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Date</th>
              <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {blogs.length > 0 ? (
              blogs.map((blog: any) => (
                <tr key={blog.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.02)' }}>
                  <td style={{ padding: '1.25rem', fontWeight: '600' }}>{blog.title}</td>
                  <td style={{ padding: '1.25rem' }}>
                    <span style={{ padding: '0.25rem 0.75rem', borderRadius: '20px', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 'bold' }}>
                      {blog.tag}
                    </span>
                  </td>
                  <td style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>{blog.date}</td>
                  <td style={{ padding: '1.25rem' }}>
                    <span style={{ color: '#10b981', fontSize: '0.875rem' }}>● Published</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No blogs found. Start by creating one!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
