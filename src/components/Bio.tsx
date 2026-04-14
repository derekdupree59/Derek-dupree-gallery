export default function Bio() {
  return (
    <section className="bg-black text-white py-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-5xl font-light tracking-wider uppercase mb-8">
              The Artist
            </h2>
            <div className="w-16 h-px bg-red-600 mb-8"></div>
          </div>

          <div className="space-y-6 text-lg font-light leading-relaxed text-gray-300">
            <p>
              Derek Dupree creates at the intersection of fine art and contemporary culture,
              where every brushstroke carries the weight of emotion and intention. His work
              challenges conventional boundaries, merging raw expression with refined technique.
            </p>
            <p>
              Drawing inspiration from the avant-garde aesthetics of high fashion and street
              culture, each piece exists as a meditation on identity, beauty, and the human
              condition. The studio becomes a sanctuary where chaos and order dance in
              perpetual dialogue.
            </p>
            <p>
              With a practice rooted in both discipline and spontaneity, Dupree's portfolio
              spans mixed media, portraiture, and abstract expressionism. Each work invites
              the viewer into a world where vulnerability meets strength, where silence
              speaks volumes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
