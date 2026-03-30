import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { cookies } = await import("next/headers");
  const isMockAdmin = cookies().get('mock_admin_session')?.value === 'true';

  let user = null;
  try {
    const supabase = createClient();
    const { data: { user: supabaseUser } } = await supabase.auth.getUser();
    user = supabaseUser;
  } catch {}

  const showSidebar = user || isMockAdmin;
  
  return (
    <div className="admin-container" style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f1f5f9' }}>
      {/* Sidebar - Only show if valid session exists */}
      {showSidebar && (
        <aside style={{ width: '260px', backgroundColor: 'var(--dark)', color: 'white', padding: '2rem 1rem' }}>
          <div style={{ marginBottom: '3rem', padding: '0 1rem' }}>
            <h2 style={{ color: 'white', fontSize: '1.25rem' }}>Admin Panel</h2>
            <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Digital Success Vision</p>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link href="/admin/dashboard" style={{ padding: '0.75rem 1rem', borderRadius: '8px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <i className="fas fa-chart-line"></i> Dashboard
            </Link>
            <Link href="/admin/leads" style={{ padding: '0.75rem 1rem', borderRadius: '8px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <i className="fas fa-users"></i> Leads
            </Link>
            <Link href="/admin/blog" style={{ padding: '0.75rem 1rem', borderRadius: '8px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <i className="fas fa-blog"></i> Manage Blogs
            </Link>
            <Link href="/" style={{ padding: '0.75rem 1rem', borderRadius: '8px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '10px', marginTop: 'auto' }}>
              <i className="fas fa-external-link-alt"></i> View Site
            </Link>
          </nav>
        </aside>
      )}

      <main style={{ flex: 1, padding: user ? '2rem' : '0' }}>
        {children}
      </main>
    </div>
  );
}
