import { PageLoader } from "@/components/loader";
import { LandingFooter, LandingHeader } from "@/ui/landing";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.14),transparent_24%),radial-gradient(circle_at_top_right,rgba(244,114,182,0.12),transparent_26%),linear-gradient(180deg,#020617_0%,#0f172a_50%,#111827_100%)] text-white">
      <PageLoader />
      <LandingHeader />
      {children}
      <LandingFooter />
    </div>
  );
}
