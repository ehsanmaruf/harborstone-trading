/** Chat-bubble-with-handset glyph used for WhatsApp links. Decorative. */
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 20.5 4.8 16.4A8.5 8.5 0 1 1 8 19.6Z" />
      <path d="M9.2 8.4c.1 3.4 3 6.3 6.4 6.4l1-1.4-1.8-1-.9.7c-1.1-.4-2.5-1.8-2.9-2.9l.7-.9-1-1.8Z" />
    </svg>
  );
}
