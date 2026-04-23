export default function VideoHero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-[#16161A]">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero-section-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
    </section>
  );
}
