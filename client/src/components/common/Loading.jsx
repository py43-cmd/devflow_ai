const Loading = ({ label = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-zinc-400">
      <span className="relative flex h-10 w-10 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-white/[0.08]" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#907cff] border-r-[#907cff]/40" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#907cff] shadow-[0_0_12px_2px_rgba(144,124,255,0.6)]" />
      </span>
      <p className="text-sm text-zinc-500">{label}</p>
    </div>
  );
};

export default Loading;
