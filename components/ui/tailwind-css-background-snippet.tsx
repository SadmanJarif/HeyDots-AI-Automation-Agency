import { cn } from "@/lib/utils";

export const Hero = ({ className }: { className?: string }) => {
  return (
    <div className={cn("w-full relative h-screen", className)}>
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#0523cc_90%,#0c38ff_100%)]" />
      </div>
    </div>
  );
};
