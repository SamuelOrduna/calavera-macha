export default function EmberSweep({ triggerKey }: { triggerKey: string | number }) {
  return <span key={triggerKey} className="sweep-ember" aria-hidden="true" />
}
