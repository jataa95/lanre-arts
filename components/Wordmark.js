export default function Wordmark({ className = "", as: Tag = "span" }) {
  return (
    <Tag className={`serif-display block select-none ${className}`} aria-label="Lanre">
      <span aria-hidden>
        Lan<em className="italic">re</em>
      </span>
    </Tag>
  );
}
