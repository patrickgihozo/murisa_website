export function ImigongoBand({ className = "" }: { className?: string }) {
  return <div className={`imigongo-band ${className}`} aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <span key={index}/>)}</div>;
}
