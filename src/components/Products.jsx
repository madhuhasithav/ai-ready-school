const products = [
  { name: "Cypher", desc: "AI for students" },
  { name: "Morpheus", desc: "AI for teachers" },
  { name: "Zion", desc: "AI tool suite" },
  { name: "NEO", desc: "Innovation lab" },
  { name: "Matrix", desc: "AI infrastructure" },
];

export default function Products() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          One platform. Five powerful AI systems.
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((p, i) => (
            <div
              key={i}
              className="border rounded-xl p-6 text-center hover:shadow-lg transition duration-300"
            >
              <h3 className="font-semibold text-lg mb-2">{p.name}</h3>
              <p className="text-gray-500 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}