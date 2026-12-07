import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import LogoutButton from "./LogoutButton";
import EditProfileForm from "./EditProfileForm";
import PortfolioManager from "./PortfolioManager"; // NEW IMPORT

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", "katasha")
    .single();

  return (
    <div className="min-h-screen bg-[#171717] p-6 md:p-12 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-white/40 text-sm">Logged in as {user.email}</p>
          </div>
          <LogoutButton />
        </div>

        {error || !profile ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-red-400">
            <p>Error loading profile.</p>
          </div>
        ) : (
          <EditProfileForm initialData={profile} />
        )}

        {/* NEW PORTFOLIO MANAGER */}
        <PortfolioManager />
      </div>
    </div>
  );
}