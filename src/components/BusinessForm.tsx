"use client";

import { useState } from "react";

export default function BusinessForm() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [description, setDescription] = useState("");

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessName,
          businessType,
          description,
        }),
      });

      const data = await response.json();

      let parsed;

      try {
        let cleaned = data.result;

// extra safety
cleaned = cleaned
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

parsed = JSON.parse(cleaned);
        setResult(parsed);
      } catch (err) {
        setError("AI returned invalid format. Try again.");
      }
    } catch (err) {
      setError("Failed to generate website. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-2xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-8">
        Generate Your Website
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Business Name"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700"
        />

        <input
          type="text"
          placeholder="Business Type"
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700"
        />

        <textarea
          placeholder="Describe your business"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full p-4 bg-white text-black rounded-lg font-semibold disabled:opacity-50"
        >
          {loading ? "Generating AI Website..." : "Generate Website"}
        </button>

        {error && (
          <p className="text-red-400 text-center mt-2">{error}</p>
        )}
      </form>

      {result && (
        <div className="mt-10 space-y-6">
          <div className="bg-gray-800 p-8 rounded-xl">
            <h1 className="text-4xl font-bold">
              {result.heroTitle}
            </h1>
            <p className="mt-2 text-gray-300">
              {result.heroSubtitle}
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">
              About
            </h2>
            <p>{result.about}</p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">
              Services
            </h2>
            <ul className="list-disc pl-6">
              {result.services?.map((service: string) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl text-center">
            <h2 className="text-2xl font-bold">
              {result.cta}
            </h2>
          </div>
        </div>
      )}
    </section>
  );
}