export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p className="text-lg text-gray-700">
          At <b>YAD – Mehek Ghar Ki</b>, we bring the authentic taste of 
          home-cooked meals to your table. Our recipes are filled with 
          love, spices, and tradition that remind you of home.
        </p>
      </div>
      <div className="flex-1">
        <img src="/logo2.png" alt="About YAD" className="w-64 mx-auto" />
      </div>
    </section>
  );
}
