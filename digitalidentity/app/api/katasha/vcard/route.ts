import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  // Fetch the live profile data
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", "katasha")
    .single();

  if (error || !profile) {
    return new NextResponse("Profile not found", { status: 404 });
  }

  // Fetch social links for the vCard
  const { data: socials } = await supabase
    .from("social_links")
    .select("*")
    .eq("profile_id", profile.id);

  const linkedin = socials?.find((s) => s.platform === "linkedin")?.url || "";
  const facebook = socials?.find((s) => s.platform === "facebook")?.url || "";

  // Helper to escape vCard text (prevents broken files if user types a comma or semicolon)
  const escapeVCard = (text: string) => text.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(profile.full_name.split(' ').slice(1).join(' '))};${escapeVCard(profile.full_name.split(' ')[0])};;;`,
    `FN:${escapeVCard(profile.full_name)}`,
    `TITLE:${escapeVCard(profile.title)}`,
    `EMAIL;type=INTERNET;type=WORK;type=pref:${escapeVCard(profile.email)}`,
  ];

  if (profile.phone_1) lines.push(`TEL;type=CELL;type=pref:${escapeVCard(profile.phone_1)}`);
  if (profile.phone_2) lines.push(`TEL;type=CELL:${escapeVCard(profile.phone_2)}`);

  if (linkedin) lines.push(`URL;type=LinkedIn:${linkedin}`);
  if (facebook) lines.push(`URL;type=Facebook:${facebook}`);

  lines.push("END:VCARD");

  const vcard = lines.join("\r\n");

  return new NextResponse(vcard, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.slug}-contact.vcf"`,
    },
  });
}