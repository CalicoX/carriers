/* Line icons for the frosted-glass tiles, drawn on a 24px grid. */
const icons = {
  consult: (
    <>
      <path d="M3.5 5.5A1.5 1.5 0 0 1 5 4h9a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 14 12H9.5L6 15v-3H5a1.5 1.5 0 0 1-1.5-1.5z" />
      <path d="M18 8.5h1A1.5 1.5 0 0 1 20.5 10v4.5A1.5 1.5 0 0 1 19 16h-.5v2.6L15.6 16h-3.1" />
      <path d="M6.5 8h6" />
    </>
  ),
  review: (
    <>
      <path d="M6.5 3.5h7L18 8v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M13.5 3.5V8H18" />
      <path d="M8.5 12h5M8.5 15h3" />
      <path d="M12.5 17.5l1.6 1.6 3.4-3.6" />
    </>
  ),
  launch: (
    <>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M5.3 5.3l4 4M14.7 9.3l4-4M14.7 14.7l4 4M9.3 14.7l-4 4" />
    </>
  )
};

export default function GlassIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
