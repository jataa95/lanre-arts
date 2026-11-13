export default function WorkSpecs({ work, className = "" }) {
  const rows = [
    ["Year", work.year],
    ["Materials", work.materials?.join(", ")],
    ["Dimensions", work.dimensions],
    ["Edition", work.edition],
  ].filter(([, v]) => v);
  if (!rows.length) return null;
  return (
    <dl className={`grid grid-cols-[7rem_1fr] gap-y-2 border-t border-ink/15 pt-4 text-[14px] ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="label pt-[3px] uppercase text-mute">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
