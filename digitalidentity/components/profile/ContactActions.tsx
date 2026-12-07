import { Phone, Mail, Download, ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

type ActionItem = {
  label: string;
  sublabel: string;
  href: string;
  icon: ReactNode;
  isPrimary?: boolean;
  external?: boolean;
  download?: boolean;
};

export function ContactActions({
  email,
  phone1,
  phone2
}: {
  email: string;
  phone1: string;
  phone2: string;
}) {

  // Helper to strip spaces for tel: links
  const formatPhone = (phone: string) => phone.replace(/\s+/g, '');

  const actions: ActionItem[] = [
    { label: "Save Contact", sublabel: "Download vCard", href: "/api/katasha/vcard", icon: <Download size={20} />, isPrimary: true, download: true },
    { label: phone1, sublabel: "Primary Mobile", href: `tel:${formatPhone(phone1)}`, icon: <Phone size={20} /> },
    phone2 ? { label: phone2, sublabel: "Secondary Mobile", href: `tel:${formatPhone(phone2)}`, icon: <Phone size={20} /> } : null,
    { label: email, sublabel: "Email Address", href: `mailto:${email}`, icon: <Mail size={20} /> },
    { label: "Facebook", sublabel: "Social Profile", href: "https://web.facebook.com/katasha.hatz/", icon: <FacebookIcon />, external: true },
    { label: "LinkedIn", sublabel: "Professional Network", href: "https://www.linkedin.com/in/katasha-siuluta-80b06b277", icon: <LinkedinIcon />, external: true },
  ].filter(Boolean) as ActionItem[];

  return (
    <section className="py-12 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {actions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noopener noreferrer" : undefined}
            download={action.download}
            className={`flex items-center justify-between p-5 rounded-2xl transition-all duration-300 group ${
              action.isPrimary
                ? "md:col-span-2 lg:col-span-3 bg-orange text-white hover:bg-orange/90 shadow-lg shadow-orange/10"
                : "bg-[#1a1a1a] border border-white/5 hover:border-orange/30 hover:bg-white/5"
            }`}
          >
            <div className="flex items-center gap-4">
              <span className={`${action.isPrimary ? "text-white" : "text-white/40 group-hover:text-orange"} transition-colors duration-300`}>
                {action.icon}
              </span>
              <div>
                <span className={`block font-semibold text-sm md:text-base ${action.isPrimary ? "text-white" : "text-white/90 group-hover:text-white"}`}>
                  {action.label}
                </span>
                <span className={`block text-xs ${action.isPrimary ? "text-white/80" : "text-white/40"}`}>
                  {action.sublabel}
                </span>
              </div>
            </div>

            <ArrowUpRight size={20} className={`${action.isPrimary ? "text-white/60 group-hover:translate-x-1 group-hover:-translate-y-1" : "text-white/20 group-hover:text-orange group-hover:translate-x-1 group-hover:-translate-y-1"} transition-all duration-300`} />
          </a>
        ))}
      </div>
    </section>
  );
}