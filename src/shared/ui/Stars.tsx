export function Stars({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={`${n} звезд`}>
      {'★'.repeat(n)}
      <span className="muted">{'★'.repeat(Math.max(0, 5 - n))}</span>
    </span>
  );
}
