export default function Plus({ open = false, className = "" }) {
  return (
    <span
      aria-hidden
      className={`relative inline-block h-3 w-3 transition-transform duration-500 ease-out-expo ${open ? "rotate-45" : ""} ${className}`}
    >
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
    </span>
  );
}
