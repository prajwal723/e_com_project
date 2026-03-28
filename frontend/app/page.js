import Navbar from "./componenets/navbar";
import ProductCard from "./componenets/productcard";

export default function Home() {
  const featured = [
    { id: 1, title: 'Wireless Headphones', price: '$59.99', description: 'Comfortable, long battery life.' },
    { id: 2, title: 'Smart Lamp', price: '$29.99', description: 'Adjustable color and brightness.' },
    { id: 3, title: 'Wooden Chair', price: '$89.00', description: 'Sturdy and stylish.' },
    { id: 4, title: 'Running Shoes', price: '$69.50', description: 'Lightweight and breathable.' },
  ];

  return (
    <>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="text-center py-12">
          <h1 className="text-4xl font-extrabold text-blue-700">Welcome to NEXUS</h1>
          <p className="text-gray-600 mt-3">Find curated products at great prices.</p>
          <a href="/products" className="inline-block mt-6 px-5 py-2 bg-blue-600 text-white rounded">Browse products</a>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Featured</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map(p => (
              <ProductCard key={p.id} title={p.title} price={p.price} description={p.description} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}