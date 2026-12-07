"use client";

import { useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2, UploadCloud, CheckCircle2 } from "lucide-react";
import { portfolioCategories } from "@/lib/data/profileData";

export default function PortfolioManager() {
  const supabase = createClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    category: portfolioCategories[0],
    description: "",
    role: "",
    organisation: "",
    project_url: "",
  });

  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      let imageUrl = "";

      // 1. Upload Image to Supabase Storage
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("portfolio")
          .upload(fileName, file);

        if (uploadError) throw new Error("Image upload failed: " + uploadError.message);

        // 2. Get Public URL
        const { data: { publicUrl } } = supabase.storage
          .from("portfolio")
          .getPublicUrl(fileName);

        imageUrl = publicUrl;
      }

      // 3. Save details to Database
      const { error: dbError } = await supabase
        .from("portfolio")
        .insert({
          title: formData.title,
          category: formData.category,
          description: formData.description,
          role: formData.role,
          organisation: formData.organisation,
          project_url: formData.project_url,
          image_url: imageUrl,
        });

      if (dbError) throw new Error("Database save failed: " + dbError.message);

      setSuccess(true);
      setFormData({ title: "", category: portfolioCategories[0], description: "", role: "", organisation: "", project_url: "" });
      setFile(null);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1a1a1a] border border-white/5 rounded-3xl p-6 md:p-8 mt-8">
      <h2 className="text-xl font-bold text-white mb-6">Add Portfolio Project</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl">{error}</div>}
        {success && <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-xl flex items-center gap-2"><CheckCircle2 size={16}/> Project added successfully!</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-white/60 uppercase mb-2">Project Title</label>
            <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 uppercase mb-2">Category</label>
            <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 appearance-none">
              {portfolioCategories.map(c => <option key={c} value={c} className="bg-charcoal">{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-white/60 uppercase mb-2">Short Description</label>
          <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50 resize-none" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold text-white/60 uppercase mb-2">Your Role</label>
            <input type="text" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 uppercase mb-2">Organisation</label>
            <input type="text" value={formData.organisation} onChange={e => setFormData({...formData, organisation: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/60 uppercase mb-2">Project URL (Optional)</label>
            <input type="url" value={formData.project_url} onChange={e => setFormData({...formData, project_url: e.target.value})} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-orange/50" />
          </div>
        </div>

        {/* Image Upload Area */}
        <div>
          <label className="block text-xs font-semibold text-white/60 uppercase mb-2">Project Image (From Device)</label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-orange/50 hover:bg-white/[0.02] transition-colors relative overflow-hidden"
          >
            {preview ? (
              <img src={preview} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-40" />
            ) : null}
            <div className="relative z-10 flex flex-col items-center text-white/60">
              <UploadCloud size={32} className="mb-2 text-orange" />
              <span className="text-sm font-semibold">{file ? file.name : "Click to upload image"}</span>
              <span className="text-xs mt-1">JPEG, PNG, or WEBP</span>
            </div>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
          </div>
        </div>

        <button disabled={loading} type="submit" className="bg-orange text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-orange/90 transition-all flex items-center justify-center gap-2">
          {loading ? <Loader2 size={18} className="animate-spin" /> : "Upload & Save Project"}
        </button>
      </form>
    </div>
  );
}