"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: supabaseError } = await supabase
        .from("leads")
        .insert([formData]);

      if (supabaseError) throw supabaseError;

      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      console.error(err);
      setError("Something went wrong. Please try again or contact us via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
        <h3>Success!</h3>
        <p>Thank you for reaching out. We'll get back to you soon.</p>
        <button onClick={() => setSuccess(false)} className="btn btn-primary" style={{ marginTop: "1rem" }}>Send Another Message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label htmlFor="name" style={{ fontWeight: "600", fontSize: "0.9rem" }}>Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="e.g. Rahul Sharma"
          required
          value={formData.name}
          onChange={handleChange}
          style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)", fontSize: "1rem" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label htmlFor="email" style={{ fontWeight: "600", fontSize: "0.9rem" }}>Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="rahul@example.com"
          required
          value={formData.email}
          onChange={handleChange}
          style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)", fontSize: "1rem" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label htmlFor="phone" style={{ fontWeight: "600", fontSize: "0.9rem" }}>Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+91 00000 00000"
          value={formData.phone}
          onChange={handleChange}
          style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)", fontSize: "1rem" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label htmlFor="message" style={{ fontWeight: "600", fontSize: "0.9rem" }}>How can we help you?</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="e.g. I want to rank my hotel website on Google..."
          required
          value={formData.message}
          onChange={handleChange}
          style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)", fontSize: "1rem", resize: "none" }}
        ></textarea>
      </div>

      {error && <p style={{ color: "#ef4444", fontSize: "0.875rem" }}>{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-accent"
        style={{ width: "100%", opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Sending..." : "Get Free SEO Consultation"}
      </button>
    </form>
  );
}
