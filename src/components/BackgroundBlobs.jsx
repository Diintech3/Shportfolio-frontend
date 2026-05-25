export default function BackgroundBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#c9a84c]/10 blur-[120px]" />
      <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#c9a84c]/10 blur-[100px]" />
      <div className="absolute bottom-20 left-1/3 h-72 w-72 rounded-full bg-white/5 blur-[90px]" />
      <div className="absolute -bottom-20 right-1/4 h-64 w-64 rounded-full bg-[#c9a84c]/5 blur-[80px]" />
    </div>
  );
}
