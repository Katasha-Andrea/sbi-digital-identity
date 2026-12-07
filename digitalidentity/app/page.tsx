import { redirect } from "next/navigation";

export default function Home() {
  // Automatically redirect the root URL to the permanent profile identifier
  redirect("/katasha");
}