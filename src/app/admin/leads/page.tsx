import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function LeadsPage() {
  const { cookies } = await import("next/headers");
  const isMockAdmin = cookies().get('mock_admin_session')?.value === 'true';

  let user = null;
  let leads: any[] = [];

  try {
    const supabase = createClient();
    const { data: { user: supabaseUser } } = await supabase.auth.getUser();
    user = supabaseUser;

    if (user) {
      const { data } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });
      leads = data || [];
    }
  } catch (error) {
    console.error("Supabase error in LeadsPage:", error);
  }

  // Fallback for Mock Admin
  if (!user && isMockAdmin) {
    user = { email: "admin@digitalvision.com" };
    leads = [
      { id: 1, name: "Rahul Sharma", email: "rahul@example.com", created_at: new Date().toISOString(), message: "Interested in SEO services." },
      { id: 2, name: "Priya Singh", email: "priya@example.com", created_at: new Date().toISOString(), message: "Quote for web design." },
      { id: 3, name: "Amit Kumar", email: "amit@example.com", created_at: new Date().toISOString(), message: "Business growth consultation." },
    ];
  }

  if (!user && !isMockAdmin) {
    return redirect("/admin/login");
  }

  return (
    <div className="leads-content">
      <div style={{ marginBottom: "2.5rem" }}>
        <h1>Leads Management</h1>
        <p style={{ color: "var(--text-muted)" }}>Manage all inquiries from your website visitors.</p>
      </div>

      <div className="glass-card" style={{ padding: "2rem" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.05)", textAlign: "left" }}>
              <th style={{ padding: "1.25rem", color: "var(--text-muted)", fontSize: "0.875rem" }}>Name</th>
              <th style={{ padding: "1.25rem", color: "var(--text-muted)", fontSize: "0.875rem" }}>Email</th>
              <th style={{ padding: "1.25rem", color: "var(--text-muted)", fontSize: "0.875rem" }}>Date</th>
              <th style={{ padding: "1.25rem", color: "var(--text-muted)", fontSize: "0.875rem" }}>Message</th>
            </tr>
          </thead>
          <tbody>
            {leads && leads.length > 0 ? (
              leads.map((lead: any) => (
                <tr key={lead.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.02)" }}>
                  <td style={{ padding: "1.25rem", fontWeight: "600" }}>{lead.name}</td>
                  <td style={{ padding: "1.25rem", color: "var(--text-muted)" }}>{lead.email}</td>
                  <td style={{ padding: "1.25rem", fontSize: "0.875rem" }}>{new Date(lead.created_at).toLocaleDateString()}</td>
                  <td style={{ padding: "1.25rem", fontSize: "0.9rem", color: "var(--text-main)" }}>{lead.message}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>No leads available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
