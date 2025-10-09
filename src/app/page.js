"use client";
import Link from "next/link";

export default function HomePage() {
  const visualizers = [
    {
      title: "Gradient Descent",
      desc: "Visualize how gradient descent minimizes the loss step by step.",
      link: "/gradient-descent",
    },
    {
      title: "Batch Gradient Descent",
      desc: "Understand batch-based optimization and convergence.",
      link: "/batch-descent",
    },
    {
      title: "Stochastic Gradient Descent",
      desc: "Explore how SGD updates weights using random samples.",
      link: "/stochastic-descent",
    },
    {
      title: "Linear Regression",
      desc: "Explore how SGD updates weights using random samples.",
      link: "/linear-regression",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        Machine Learning Made Simple
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
        {visualizers.map((item, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col justify-between transition transform hover:scale-105 hover:shadow-blue-500/40 duration-300"
          >
            <div>
              <h2 className="text-2xl font-semibold mb-3">{item.title}</h2>
              <p className="text-gray-300 mb-6">{item.desc}</p>
            </div>
            <Link
              href={item.link}
              className="mt-auto text-center border-blue-500 border-2 text-white font-medium py-2 px-4 rounded-xl transition duration-300"
            >
              Open Visualizer →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
