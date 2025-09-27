export default function Navbar() {
  return (
    <header className="fixed top-0 w-full bg-cream shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <img src="/logo.png" alt="YAD Logo" className="h-12" />
        <nav>
          <ul className="hidden md:flex gap-8 font-semibold">
            <li><a href="#home" className="hover:text-primary">Home</a></li>
            <li><a href="#about" className="hover:text-primary">About</a></li>
            <li><a href="#menu" className="hover:text-primary">Menu</a></li>
            <li><a href="#gallery" className="hover:text-primary">Gallery</a></li>
            <li><a href="#contact" className="hover:text-primary">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
