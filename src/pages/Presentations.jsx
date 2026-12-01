export default function Presentations() {
  return (
    <video
      className="block aspect-video w-full rounded-2xl border border-ink-700 bg-black shadow-2xl"
      controls
      playsInline
      preload="metadata"
      aria-label="CS 5388 Sprint 4 presentation"
    >
      <source src="/presentations/cs-5388-s4.mp4" type="video/mp4" />
    </video>
  )
}
