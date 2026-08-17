import { BRAND } from "@/lib/theme";

export function SiteFooter() {
  return (
    <div className="mt-16 pb-8 text-center relative z-20">
      <p className="font-mono text-sm font-bold opacity-80" style={{ color: BRAND.green }}>
        Made with ❤️ by Priyanshu Rawat
        <span className="mx-2 opacity-50">|</span>
        <a href="https://github.com/insanityatpeak" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity" style={{ color: BRAND.green }}>GitHub</a>
        <span className="mx-2 opacity-50">|</span>
        <a href="https://www.linkedin.com/in/priyanshu-rawat-235518242/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity" style={{ color: BRAND.green }}>LinkedIn</a>
      </p>
    </div>
  );
}
