const items = [
  { title: "Starters", dishes: "Samosa, Pakora, Soup" },
  { title: "Main Course", dishes: "Paneer Butter Masala, Dal Tadka, Biryani" },
  { title: "Desserts", dishes: "Gulab Jamun, Rasmalai, Kheer" },
  { title: "Beverages", dishes: "Lassi, Masala Chai, Coffee" },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-cream py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Our Menu</h2>
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {items.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
            <p className="text-gray-700">{item.dishes}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
