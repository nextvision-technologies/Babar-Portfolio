// The site's mark: a page (build), a lens (find) and a speech bubble (follow).
export function Mark({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 42 44" className={className} aria-hidden="true">
      <rect width="19" height="19" rx="4" fill="var(--color-brand)" />
      <circle cx="32.5" cy="9.500" r="9.500" fill="var(--color-sky)" />
      <path d="M0 28a5 5 0 0 1 5-5h32a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5H13l-8 6v-6a5 5 0 0 1-5-5z" fill="currentColor" />
    </svg>
  )
}
