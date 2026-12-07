import { IdentityHeader } from "@/components/profile/IdentityHeader";
import { Introduction } from "@/components/profile/Introduction";
import { ContactActions } from "@/components/profile/ContactActions";
import { OrganisationsVentures } from "@/components/profile/OrganisationsVentures";
import { ServicesExpertise } from "@/components/profile/ServicesExpertise";
import { IdeaToImpact } from "@/components/profile/IdeaToImpact";
import { SelectedWork } from "@/components/profile/SelectedWork";
import { TrainingSpeaking } from "@/components/profile/TrainingSpeaking";
import { WhoIWorkWith } from "@/components/profile/WhoIWorkWith";
import { LetsWorkTogether } from "@/components/profile/LetsWorkTogether";
import { QRCodeSection } from "@/components/profile/QRCodeSection";
import { Philosophy } from "@/components/profile/Philosophy";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export default async function KatashaProfile() {
  const supabase = await createClient();

  // Fetch the profile data from the database
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", "katasha")
    .eq("is_active", true)
    .single();

  // If the profile is deactivated or doesn't exist, show a 404 page
  if (!profile) {
    notFound();
  }

  return (
    <main className="min-h-screen flex flex-col bg-[#171717]">
      {/* 1. Hero & Identity */}
      <IdentityHeader
        name={profile.full_name}
        title={profile.title}
        positioning={profile.positioning}
      />

      {/* 2. Introduction */}
      <Introduction text={profile.intro} />

      {/* 3. Contact Cards */}
      <ContactActions
        email={profile.email}
        phone1={profile.phone_1}
        phone2={profile.phone_2}
      />

      {/* 4. Organisations & Ventures */}
      <OrganisationsVentures />

      {/* 5. What I Do (Services) */}
      <ServicesExpertise />

      {/* 6. From Idea to Impact */}
      <IdeaToImpact />

      {/* 7. Selected Work (Fetches real projects from Supabase) */}
      <SelectedWork />

      {/* 8. Training & Speaking */}
      <TrainingSpeaking />

      {/* 9. Who I Work With */}
      <WhoIWorkWith />

      {/* 10. Let's Work Together (Final CTA) */}
      <LetsWorkTogether />

      {/* 11. QR Code */}
      <QRCodeSection />

      {/* 12. Philosophy */}
      <Philosophy
        text={profile.philosophy}
        closing={profile.philosophy_closing}
      />
    </main>
  );
}