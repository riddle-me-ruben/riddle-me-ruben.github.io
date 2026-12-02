export default function Presentations() {
  return (
    <video
      className="block aspect-video w-full rounded-2xl border border-ink-700 bg-black shadow-2xl"
      controls
      playsInline
      preload="metadata"
      aria-label="CS 5388 Sprint 5 presentation"
    >
      <source src="/presentations/sprint-5.mp4" type="video/mp4" />
    </video>
  )
}
