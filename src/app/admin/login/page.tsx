import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: { message: string };
}) {
  const signIn = async (formData: FormData) => {
    "use server";

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    // Check for hardcoded credentials for local dev
    if (email === "admin@digitalvision.com" && password === "admin123") {
      const { cookies } = await import("next/headers");
      cookies().set('mock_admin_session', 'true', { path: '/' });
      return redirect("/admin/dashboard");
    }

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return redirect("/admin/login?message=Could not authenticate user");
    }

    return redirect("/admin/dashboard");
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Admin Login</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Digital Success Vision Dashboard</p>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="email" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="admin@example.com"
              required
              style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="password" style={{ fontSize: '0.875rem', fontWeight: '600' }}>Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }}
            />
          </div>

          {searchParams?.message && (
            <p style={{ fontSize: '0.875rem', color: '#ef4444', textAlign: 'center' }}>
              {searchParams.message}
            </p>
          )}

          <button
            formAction={signIn}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
