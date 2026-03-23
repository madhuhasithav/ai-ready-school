export default function Navbar() {
  return (
    <nav className="border-b">
      <nav className="border-b bg-white sticky top-0"></nav>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold">AI Ready School</h1>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-gray-600">
          <a href="#" className="hover:text-black transition">Products</a>
          <a href="#" className="hover:text-black transition">Schools</a>
          <a href="#" className="hover:text-black transition">About</a>
        </div>

        {/* CTA */}
        <button className="bg-blue-600 hover:bg-blue-700 transition duration-300 text-white px-4 py-2 rounded-lg">
          Book Demo
        </button>

      </div>
    </nav>
  );
}