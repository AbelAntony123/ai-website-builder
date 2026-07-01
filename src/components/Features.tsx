export default function Features() {
  const features = [
    {
      title: "AI Content Generation",
      description: "Generate website content automatically from business details.",
    },
    {
      title: "Modern Templates",
      description: "Create responsive websites that look professional.",
    },
    {
      title: "One-Click Publishing",
      description: "Publish websites instantly without coding knowledge.",
    },
  ];

  return (
    <section className="py-24 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {feature.title}
            </h3>

            <p className="text-gray-300">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}