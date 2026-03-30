import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminDashboard() {
  const { cookies } = await import("next/headers");
  const isMockAdmin = cookies().get('mock_admin_session')?.value === 'true';

  let user = null;
  let totalLeads = 0;
  let recentLeads: any[] = [];

  try {
    const supabase = createClient();
    const { data: { user: supabaseUser } } = await supabase.auth.getUser();
    user = supabaseUser;

    if (user) {
      // Fetch some basic stats
      const { count } = await supabase
        .from("leads")
        .select("*", { count: 'exact', head: true });
      totalLeads = count || 0;

      const { data } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);
      recentLeads = data || [];
    }
  } catch (error) {
    console.error("Supabase error (using mock mode):", error);
  }

  // Fallback for Mock Admin
  if (!user && isMockAdmin) {
    user = { email: "admin@digitalvision.com" };
    totalLeads = 124; // Mock data
    recentLeads = [
      { id: 1, name: "Rahul Sharma", email: "rahul@example.com", created_at: new Date().toISOString() },
      { id: 2, name: "Priya Singh", email: "priya@example.com", created_at: new Date().toISOString() },
      { id: 3, name: "Amit Kumar", email: "amit@example.com", created_at: new Date().toISOString() },
    ];
  }

  if (!user && !isMockAdmin) {
    return redirect("/admin/login");
  }

  const signOut = async () => {
    "use server";
    const { cookies } = await import("next/headers");
    cookies().delete('mock_admin_session');
    
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {}
    
    return redirect("/admin/login");
  };

  return (
    <div className="dashboard-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Overview Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.email}</p>
        </div>
        <form action={signOut}>
          <button className="btn btn-primary" style={{ backgroundColor: '#ef4444', border: 'none' }}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Leads</p>
              <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{totalLeads || 0}</h2>
            </div>
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)', height: 'fit-content' }}>
              <i className="fas fa-users"></i>
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#10b981' }}>+12% from last month</p>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Conversion Rate</p>
              <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>8.4%</h2>
            </div>
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', height: 'fit-content' }}>
              <i className="fas fa-percentage"></i>
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#10b981' }}>+2.1% higher than average</p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3>Recent Leads</h3>
          <Link href="/admin/leads" style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 'bold' }}>See All Leads →</Link>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', textAlign: 'left' }}>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Full Name</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Email</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Date</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {recentLeads && recentLeads.length > 0 ? (
              recentLeads.map((lead: any) => (
                <tr key={lead.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.02)' }}>
                  <td style={{ padding: '1rem', fontWeight: '600' }}>{lead.name}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{lead.email}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>{new Date(lead.created_at).toLocaleDateString()}</td>
                  <td style={{ padding: '1rem' }}>
                    <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }}>View Details</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No leads found yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
