import { ChevronRight } from "lucide-react";

export default function ExplorePage() {
  const exploreCards = [
    {
      title: "Libraries",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80",
      description: "Access world-class library resources",
    },
    {
      title: "Research",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
      description: "Discover groundbreaking innovation",
    },
    {
      title: "Museums",
      image: "https://images.unsplash.com/photo-1565808229102-982f340b9b1f?w=800&q=80",
      description: "Explore prestigious collections",
    },
  ];

  return (
    <div className="space-y-10 p-4">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-8 shadow-xl">
        <h1 className="text-4xl font-bold">Explore</h1>
        <p className="text-slate-300">Discover resources & opportunities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exploreCards.map((card, i) => (
          <div
            key={i}
            className="group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
          >
            <img
              src={card.image}
              className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            />

            <div className="p-4 bg-slate-900 text-white">
              <h3 className="text-xl font-bold">{card.title}</h3>
              <p className="opacity-80">{card.description}</p>

              <button className="mt-3 flex items-center gap-2 opacity-60 group-hover:opacity-100 transition">
                Learn More <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
