// "Buddy-Rito" set like the logo: capital R, a short tight hyphen in sunset red.
export default function Wordmark({ className = '' }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap font-display font-extrabold tracking-[-0.03em] ${className}`}>
      Buddy<span aria-hidden="true" className="mx-[0.04em] text-chile">-</span><span className="sr-only">-</span>Rito
    </span>
  );
}
