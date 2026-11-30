// lucide-react no longer ships brand icons, so the Facebook mark is inlined here.
export default function FacebookIcon({ size = 20, className = '', ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...rest}>
      <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8s-1.3-.2-2.5-.2c-2.6 0-4.3 1.6-4.3 4.4v2.5H7.2v3.3h2.9V22h3.4z" />
    </svg>
  )
}
