import { Download, QrCode } from "lucide-react";

export function QRCodeSection() {
  return (
    <section className="py-12 px-6 max-w-6xl mx-auto">
      <div className="dark-glass rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">

        {/* Subtle background glow for the QR side */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-orange/10 blur-[120px] pointer-events-none rounded-full" />

        <div className="flex-1 text-center md:text-left relative z-10">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <QrCode size={24} className="text-orange" />
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Share Profile</h3>
          </div>

          <p className="text-white/60 text-base md:text-lg mb-8 max-w-md mx-auto md:mx-0">
            Scan this code to instantly connect, save contact details, and view my digital identity.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/api/katasha/qr?format=png"
              download
              className="flex items-center justify-center gap-2 bg-orange text-white px-8 py-4 rounded-xl text-sm font-semibold uppercase tracking-wide hover:bg-orange/90 transition-all hover:scale-105 shadow-lg shadow-orange/20"
            >
              <Download size={18} /> Download PNG
            </a>
            <a
              href="/api/katasha/qr?format=svg"
              download
              className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl text-sm font-semibold uppercase tracking-wide hover:bg-white/10 transition-all hover:scale-105"
            >
              <Download size={18} /> Download SVG
            </a>
          </div>
        </div>

        {/* Larger QR Code Container */}
        <div className="relative z-10 w-56 h-56 md:w-72 md:h-72 bg-white p-4 rounded-3xl shrink-0 shadow-2xl shadow-black/50 group hover:scale-105 transition-transform duration-500">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/api/katasha/qr?format=png"
            alt="Profile QR Code"
            className="w-full h-full object-contain rounded-xl"
          />
        </div>

      </div>
    </section>
  );
}