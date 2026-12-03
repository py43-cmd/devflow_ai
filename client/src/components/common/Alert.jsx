const Alert = ({ children }) => {
  if (!children) {
    return null;
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/[0.08] px-3.5 py-2.5 text-sm text-red-300"
    >
      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
      <span>{children}</span>
    </div>
  );
};

export default Alert;
