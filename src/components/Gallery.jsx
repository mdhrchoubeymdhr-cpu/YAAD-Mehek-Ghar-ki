export default function Gallery() {
  return (
    <section id="gallery" className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Gallery</h2>
      <div className="grid md:grid-cols-4 gap-4 max-w-6xl mx-auto px-6">
        <img src="/food1.jpg" alt="Food" className="rounded-lg shadow" />
        <img src="/food2.jpg" alt="Food" className="rounded-lg shadow" />
        <img src="/food3.jpg" alt="Food" className="rounded-lg shadow" />
        <img src="/food4.jpg" alt="Food" className="rounded-lg shadow" />
      </div>
    </section>
  );
}
