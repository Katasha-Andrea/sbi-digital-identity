"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2, CheckCircle2 } from "lucide-react";

export default function EditProfileForm({ initialData }: { initialData: any }) {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    full_name: initialData.full_name || "",
    title: initialData.title || "",
    positioning: initialData.positioning || "",
    intro: initialData.intro || "",
    philosophy: initialData.philosophy || "",
    philosophy_closing: initialData.philosophy_closing || "",
    email: initialData.email || "",
    phone_1: initialData.phone_1 || "",
    phone_2: initialData.phone_2 || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        full_name: formData.full_name,
        title: formData.title,
        positioning: formData.positioning,
        intro: formData.intro,
        philosophy: formData.philosophy,
        philosophy_closing: formData.philosophy_closing,
        email: formData.email,
        phone_1: formData.phone_1,
        phone_2: formData.phone_2,
        updated_at: new Date().toISOString(),
      })
      .eq("slug", "katasha");

    if (updateError) {
      setError(updateError.message);
    } else {
      setSuccess(true);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#1a1a1a] border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <h2 className="text-xl font-bold">Edit Profile Content</h2>
        {success && (
          <span className="flex items-center gap-2 text-green-400 text-sm font-semibold">
            <CheckCircle2 size={16} /> Saved successfully
          </span>
        )}
        {error && <span className="text-red-400 text-sm font-semibold">{error}</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Full Name</label>
          <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Professional Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors" required />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Positioning Statement</label>
        <input type="text" name="positioning" value={formData.positioning} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors" required />
      </div>

      {/* NEW CONTACT FIELDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Email Address</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Primary Phone</label>
          <input type="text" name="phone_1" value={formData.phone_1} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Secondary Phone</label>
          <input type="text" name="phone_2" value={formData.phone_2} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Introduction</label>
        <textarea name="intro" value={formData.intro} onChange={handleChange} rows={4} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors resize-none" required />
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Philosophy</label>
        <textarea name="philosophy" value={formData.philosophy} onChange={handleChange} rows={6} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors resize-none" required />
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Philosophy Closing Quote</label>
        <textarea name="philosophy_closing" value={formData.philosophy_closing} onChange={handleChange} rows={2} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 transition-colors resize-none" required />
      </div>

      <div className="pt-6 border-t border-white/10">
        <button type="submit" disabled={loading} className="bg-orange text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-orange/90 transition-all flex items-center justify-center gap-2">
          {loading ? <Loader2 size={18} className="animate-spin" /> : "Save Changes"}
        </button>
      </div>
    </form>
  );
}