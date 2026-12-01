export function SectionHeading({ index, label, title, className = "" }) {
  const cleanTitle =
    typeof title === "string" ? title.replace(/\.$/, "") : title;

  return (
    <div className={className}>
      <div className="flex items-center gap-3 mb-3.5">
        <span className="w-6 h-[2px] bg-[#d4a373]" aria-hidden="true" />
        <p className="font-mono text-xs tracking-[0.04em] text-[#efe9de]/80 tabular-nums">
          <span className="text-[#d4a373] font-medium">{index}</span>
          <span className="mx-2 text-[#9e978e]/50">/</span>
          <span>{label}</span>
        </p>
      </div>
      <h2 className="font-sans font-semibold text-3xl sm:text-5xl md:text-[3.25rem] tracking-[-0.03em] leading-[1.03] text-[#faf8f5]">
        {cleanTitle}
      </h2>
    </div>
  );
}
