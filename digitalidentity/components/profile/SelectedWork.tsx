import { portfolioCategories } from "@/lib/data/profileData";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";

export async function SelectedWork() {
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("portfolio")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto border-t border-white/10">
      <div className="mb-12">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-4">Selected Work</h2>
        <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
          A collection of initiatives, digital solutions, business projects and experiences that reflect my work across entrepreneurship, technology and social impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects && projects.length > 0 ? (
          projects.map((project) => (
            <div key={project.id} className="group relative bg-[#1a1a1a] border border-white/5 rounded-3xl overflow-hidden hover:border-orange/30 transition-colors h-[24rem] flex flex-col justify-end cursor-pointer">
              {project.image_url && (
                <Image
                  src={project.image_url}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                />
              )}
              <div className="relative z-10 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/90 to-transparent pt-12 px-8 pb-8">
                <p className="text-orange text-xs font-bold uppercase tracking-wider mb-2">{project.category}</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-bold text-xl line-clamp-1">{project.title}</h3>
                  {project.project_url && (
                    <a href={project.project_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full group-hover:bg-orange group-hover:text-white transition-colors">
                      <ArrowUpRight size={16} className="text-white" />
                    </a>
                  )}
                </div>
                <p className="text-white/60 text-sm mt-1 line-clamp-2">{project.description}</p>
                {(project.role || project.organisation) && (
                  <p className="text-white/40 text-xs mt-3">{project.role} {project.organisation ? `at ${project.organisation}` : ''}</p>
                )}
              </div>
            </div>
          ))
        ) : (
          portfolioCategories.map((category) => (
            <div key={category} className="group relative bg-[#1a1a1a] border border-white/5 rounded-3xl overflow-hidden hover:border-orange/30 transition-colors h-64 flex flex-col justify-end p-8 cursor-pointer">
              <div className="absolute inset-0 bg-white/[0.02] flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                 <div className="flex flex-col items-center text-white/20">
                   <ImageIcon size={48} className="mb-2" />
                   <span className="text-xs uppercase tracking-widest font-semibold">Awaiting Upload</span>
                 </div>
              </div>
              <div className="relative z-10 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/80 to-transparent pt-12 -mx-8 -mb-8 px-8 pb-8">
                <p className="text-orange text-xs font-bold uppercase tracking-wider mb-2">{category}</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-bold text-xl">Project Title Placeholder</h3>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}