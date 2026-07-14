export function PssIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/assets/pay-small-small.png"
      alt="Pay Small Small"
      width={size}
      height={size}
      className={className}
    />
  );
}
