"use client";
import Link from "next/link";

// Visualizer card component
function VisualizerCard({ title, desc, link }) {
  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col justify-between transition-transform transform hover:scale-105 hover:shadow-blue-500/50 duration-300">
      <div>
        <h3 className="text-2xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-300">{desc}</p>
      </div>
      <Link
        href={link}
        className="mt-6 text-center border-2 border-blue-500 text-white font-medium py-2 px-4 rounded-xl transition-colors duration-300 hover:bg-blue-500 hover:text-gray-900"
      >
        Open Visualizer →
      </Link>
    </div>
  );
}

// Category section component
function CategorySection({ title, visualizers }) {
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-semibold mb-6 border-b border-blue-500 pb-2">
        {title}
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visualizers.map((item, idx) => (
          <VisualizerCard key={idx} {...item} />
        ))}
      </div>
    </section>
  );
}

// Main homepage
export default function HomePage() {
  const categories = [
    {

      title: "Essence of linear algebra",
      visualizers: [
        {
          title: "Vectors",
          desc: "Beginning the linear algebra series with the basics.",
          link: "/vector",
        },
        // {
        //   title: "Batch Gradient Descent",
        //   desc: "Understand batch-based optimization and convergence.",
        //   link: "/batch-descent",
        // },
        // {
        //   title: "Stochastic Gradient Descent",
        //   desc: "Explore how SGD updates weights using random samples.",
        //   link: "/stochastic-descent",
        // },
        // {
        //   title: "Loss & Cost Functions",
        //   desc: "Learn how loss and cost functions measure prediction error.",
        //   link: "/loss-functions",
        // },
      ],
    },
    {
      
      title: "Basics",
      visualizers: [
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
          title: "Loss & Cost Functions",
          desc: "Learn how loss and cost functions measure prediction error.",
          link: "/loss-functions",
        },
      ],
    },
    {
      title: "Supervised Learning",
      visualizers: [
        {
          title: "Linear Regression",
          desc: "Learn how models predict continuous outputs.",
          link: "/linear-regression",
        },
        {
          title: "Logistic Regression",
          desc: "Predict probabilities for classification problems.",
          link: "/logistic-regression",
        },
        {
          title: "Decision Trees",
          desc: "Visualize how trees split data based on features.",
          link: "/decision-trees",
        },
      ],
    },
    {
      title: "Unsupervised Learning",
      visualizers: [
        {
          title: "K-Means Clustering",
          desc: "Group data points into clusters automatically.",
          link: "/k-means",
        },
        {
          title: "PCA",
          desc: "Reduce dimensions and visualize high-dimensional data.",
          link: "/pca",
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-12 md:px-16 lg:px-24">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
        Machine Learning Made Simple
      </h1>

      {categories.map((category, idx) => (
        <CategorySection key={idx} {...category} />
      ))}
    </main>
  );
}
