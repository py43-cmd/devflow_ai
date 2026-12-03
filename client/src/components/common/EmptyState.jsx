import Button from "./Button";

const EmptyState = ({ title, description, actionLabel, onAction }) => {
  return (
    <div className="df-card flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#907cff]/25 bg-[#907cff]/10 text-lg text-[#c0adff] shadow-[0_0_40px_-16px_rgba(144,124,255,0.9)]">
        ✦
      </div>
      <h3 className="font-display text-lg font-semibold text-zinc-100">{title}</h3>
      {description ? (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-zinc-500">
          {description}
        </p>
      ) : null}
      {actionLabel && onAction ? (
        <div className="mt-6">
          <Button onClick={onAction}>{actionLabel}</Button>
        </div>
      ) : null}
    </div>
  );
};

export default EmptyState;
