export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex flex-col justify-center items-center text-center bg-[url('/banner.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10">
        <img src="/logo.png" alt="YAD Logo" className="w-32 mx-auto mb-4" />
        <h1 className="text-5xl font-bold text-white">YAD</h1>
        <p className="text-xl text-cream">Mehek Ghar Ki</p>
        <a href="#menu" className="mt-6 inline-block bg-primary text-white px-6 py-3 rounded-md font-semibold hover:bg-secondary transition">
          View Menu
        </a>
      </div>
    </section>
  );
}
