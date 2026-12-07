/** The thin label bar used at the top of each section: "{   LABEL   •   LABEL   }" */
export default function SectionBar({ label, dark = false }: { label: string; dark?: boolean }) {
  const c = dark ? "text-white/70" : "text-[#3a3a3a]";
  return (
    <div className={`flex items-center justify-between px-(--gutter) pt-28 text-[12px] tracking-[0.08em] ${c}`}>
      <span aria-hidden="true">{"{"}</span>
      <span>{label}</span>
      <span className="text-gold text-[14px]" aria-hidden="true">✦</span>
      <span aria-hidden="true">{label}</span>
      <span aria-hidden="true">{"}"}</span>
    </div>
  );
}
