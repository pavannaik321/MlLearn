"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip);

export default function BatchGradientDescentPage() {
  const [learningRate, setLearningRate] = useState(0.01);
  const [epochs, setEpochs] = useState(100);
  const [batchSize, setBatchSize] = useState(2);
  const [m, setM] = useState(0);
  const [c, setC] = useState(0);
  const [lossHistory, setLossHistory] = useState([]);

  const X = [1, 2, 3, 4, 5, 6, 7, 8];
  const y = [3, 5, 7, 9, 11, 13, 15, 17];

  useEffect(() => {
    runBatchGradientDescent();
  }, [learningRate, epochs, batchSize]);

  const runBatchGradientDescent = () => {
    let m_temp = 0;
    let c_temp = 0;
    const n = X.length;
    const lossArr = [];

    for (let epoch = 0; epoch < epochs; epoch++) {
      // Shuffle data (optional for visualization)
      const indices = [...Array(n).keys()].sort(() => Math.random() - 0.5);

      for (let i = 0; i < n; i += batchSize) {
        const batchIndices = indices.slice(i, i + batchSize);
        const X_batch = batchIndices.map((idx) => X[idx]);
        const y_batch = batchIndices.map((idx) => y[idx]);
        const bSize = X_batch.length;

        const y_pred = X_batch.map((x) => m_temp * x + c_temp);

        const dm =
          (-2 / bSize) *
          X_batch.reduce((acc, xi, idx) => acc + xi * (y_batch[idx] - y_pred[idx]), 0);
        const dc =
          (-2 / bSize) * y_batch.reduce((acc, yi, idx) => acc + (yi - y_pred[idx]), 0);

        m_temp -= learningRate * dm;
        c_temp -= learningRate * dc;
      }

      // Compute loss on all data after each epoch
      const y_pred_all = X.map((x) => m_temp * x + c_temp);
      const loss =
        (1 / n) * y.reduce((acc, yi, idx) => acc + (yi - y_pred_all[idx]) ** 2, 0);
      if (epoch % 10 === 0) lossArr.push(loss);
    }

    setM(parseFloat(m_temp.toFixed(2)));
    setC(parseFloat(c_temp.toFixed(2)));
    setLossHistory(lossArr);
  };

  const data = {
    labels: lossHistory.map((_, i) => i * 10),
    datasets: [
      {
        label: "Loss Over Epochs (Batch GD)",
        data: lossHistory,
        borderColor: "rgb(37, 99, 235)",
        borderWidth: 2,
        fill: false,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-center w-full">
          Batch Gradient Descent Visualizer
        </h1>
        <Link
          href="/"
          className="absolute left-10 border-blue-500 border-1 text-white py-2 px-4 rounded-xl transition duration-300"
        >
          ← Back
        </Link>
      </div>

      {/* Grid Section */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="text-xl mb-3 font-semibold">Parameters</h2>

          <label className="block mb-2">Learning Rate: {learningRate}</label>
          <input
            type="range"
            min="0.001"
            max="0.1"
            step="0.001"
            value={learningRate}
            onChange={(e) => setLearningRate(parseFloat(e.target.value))}
            className="w-full"
          />

          <label className="block mt-4 mb-2">Epochs: {epochs}</label>
          <input
            type="range"
            min="50"
            max="1000"
            step="10"
            value={epochs}
            onChange={(e) => setEpochs(parseInt(e.target.value))}
            className="w-full"
          />

          <label className="block mt-4 mb-2">Batch Size: {batchSize}</label>
          <input
            type="range"
            min="1"
            max={X.length}
            step="1"
            value={batchSize}
            onChange={(e) => setBatchSize(parseInt(e.target.value))}
            className="w-full"
          />

          <div className="mt-6 text-lg">
            <p>
              Final Slope (m):{" "}
              <span className="text-blue-400 font-semibold">{m}</span>
            </p>
            <p>
              Final Intercept (c):{" "}
              <span className="text-blue-400 font-semibold">{c}</span>
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="text-xl mb-3 font-semibold">Loss vs Epochs</h2>
          <Line data={data} />
        </div>
      </div>

      {/* Explanation Section */}
      <div className="bg-gray-800 mt-10 p-8 rounded-2xl shadow-md max-w-full mx-auto">
        <h2 className="text-2xl font-bold mb-4">What is Batch Gradient Descent?</h2>
        <p className="text-gray-300 mb-4 leading-relaxed">
          Batch Gradient Descent is a variation of gradient descent that updates model
          parameters after processing a small batch of the training data instead of the
          entire dataset at once. It provides a balance between the efficiency of Stochastic
          Gradient Descent (SGD) and the stability of Full Gradient Descent.
        </p>

        <h3 className="text-xl font-semibold mb-2">Formula:</h3>
        <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-blue-400 mb-4">
          {`m = m - α * (1/b) * Σ(∂L/∂m)
c = c - α * (1/b) * Σ(∂L/∂c)`}
        </pre>

        <h3 className="text-xl font-semibold mb-2">Explanation of Terms:</h3>
        <ul className="list-disc ml-6 text-gray-300 space-y-2">
          <li>
            <strong>b</strong>: Batch size — number of samples used in one update step.
          </li>
          <li>
            <strong>α (alpha)</strong>: Learning rate — controls the step size.
          </li>
          <li>
            <strong>∂L/∂m, ∂L/∂c</strong>: Gradients computed on the batch.
          </li>
          <li>
            Each epoch processes all data, but in smaller chunks called batches.
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-2">Why Use Batch Gradient Descent?</h3>
        <ul className="list-disc ml-6 text-gray-300 space-y-2">
          <li>More memory-efficient than full-batch gradient descent.</li>
          <li>
            Provides smoother convergence than stochastic gradient descent (which uses one
            sample at a time).
          </li>
          <li>Widely used in deep learning frameworks.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          Batch Gradient Descent in TensorFlow:
        </h3>
        <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-blue-400 mb-6">
          {`import tensorflow as tf

# Sample data
X = tf.constant([1., 2., 3., 4., 5., 6.])
y = tf.constant([3., 5., 7., 9., 11., 13.])

# Model parameters
m = tf.Variable(0.1)
c = tf.Variable(0.1)
alpha = 0.01
batch_size = 2

dataset = tf.data.Dataset.from_tensor_slices((X, y)).batch(batch_size)

for epoch in range(200):
    for X_batch, y_batch in dataset:
        with tf.GradientTape() as tape:
            y_pred = m * X_batch + c
            loss = tf.reduce_mean(tf.square(y_batch - y_pred))
        grads = tape.gradient(loss, [m, c])
        m.assign_sub(alpha * grads[0])
        c.assign_sub(alpha * grads[1])

print(f"Trained values: m = {m.numpy():.4f}, c = {c.numpy():.4f}")`}
        </pre>

        <p className="text-gray-300">
          TensorFlow’s <code>Dataset.batch()</code> API allows easy creation of batches for
          training, enabling efficient gradient computation and parameter updates.
        </p>
      </div>
    </div>
  );
}
