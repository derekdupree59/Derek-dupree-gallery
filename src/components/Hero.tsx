export default function Hero() {
  return (
    <section className="relative min-h-screen bg-white">
      <div className="absolute inset-0">
        <img
          src="/nano-banana-2-1775159891829_cropped.jpg"
          alt="Derek Dupree in studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-end">
        <div className="container mx-auto px-6 pb-20 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-light tracking-wider text-black mb-6 uppercase">
            Derek Dupree
          </h1>
          <div className="w-24 h-px bg-red-600 mb-8"></div>
          <p className="text-xl md:text-2xl font-light text-gray-800 leading-relaxed max-w-2xl">
            Where paint meets passion, where canvas becomes conversation.
            Each piece tells a story of exhaustion and exhilaration,
            of chaos transformed into beauty.
          </p>
        </div>
      </div>
    </section>
  );
}
