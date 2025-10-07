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

export default function GradientDescentPage() {
    const [learningRate, setLearningRate] = useState(0.01);
    const [epochs, setEpochs] = useState(100);
    const [m, setM] = useState(0);
    const [c, setC] = useState(0);
    const [lossHistory, setLossHistory] = useState([]);

    const X = [1, 2, 3, 4, 5];
    const y = [3, 5, 7, 9, 11];

    useEffect(() => {
        runGradientDescent();
    }, [learningRate, epochs]);

    const runGradientDescent = () => {
        let m_temp = 0;
        let c_temp = 0;
        const n = X.length;
        const lossArr = [];

        for (let i = 0; i < epochs; i++) {
            const y_pred = X.map((x) => m_temp * x + c_temp);
            const loss =
                (1 / n) *
                y.reduce((acc, yi, idx) => acc + (yi - y_pred[idx]) ** 2, 0);

            const dm =
                (-2 / n) *
                X.reduce((acc, xi, idx) => acc + xi * (y[idx] - y_pred[idx]), 0);
            const dc =
                (-2 / n) * y.reduce((acc, yi, idx) => acc + (yi - y_pred[idx]), 0);

            m_temp -= learningRate * dm;
            c_temp -= learningRate * dc;

            if (i % 10 === 0) lossArr.push(loss);
        }

        setM(m_temp.toFixed(2));
        setC(c_temp.toFixed(2));
        setLossHistory(lossArr);
    };

    const data = {
        labels: lossHistory.map((_, i) => i * 10),
        datasets: [
            {
                label: "Loss Over Epochs",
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
                    Gradient Descent Visualizer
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
                <h2 className="text-2xl font-bold mb-4">What is Gradient Descent?</h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                    Gradient Descent is an optimization algorithm used to find the best
                    values for parameters (like <strong>m</strong> and <strong>c</strong>)
                    that minimize a loss function. In simple terms, it helps our model
                    learn by taking small steps in the direction that reduces the error.
                </p>

                <h3 className="text-xl font-semibold mb-2">Formula:</h3>
                <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-blue-400 mb-4">
                    {`m = m - α * (∂L/∂m)
c = c - α * (∂L/∂c)`}
                </pre>

                <h3 className="text-xl font-semibold mb-2">Explanation of Terms:</h3>
                <ul className="list-disc ml-6 text-gray-300 space-y-2">
                    <li>
                        <strong>m</strong>: The slope of the line — it decides how steep the
                        line is.
                    </li>
                    <li>
                        <strong>c</strong>: The intercept — it decides where the line cuts
                        the y-axis.
                    </li>
                    <li>
                        <strong>α (alpha)</strong>: The learning rate — it controls how big
                        a step we take in each iteration. If it’s too large, we might overshoot;
                        if it’s too small, learning becomes slow.
                    </li>
                    <li>
                        <strong>∂L/∂m, ∂L/∂c</strong>: The partial derivatives of the loss
                        function — they show the direction of the steepest increase in loss.
                        We subtract them to move toward the minimum loss.
                    </li>
                    <li>
                        <strong>Epochs</strong>: Number of times we repeat this process to
                        gradually minimize the loss.
                    </li>
                </ul>

                <h3 className="text-xl font-semibold mt-6 mb-2">Intuition:</h3>
                <p className="text-gray-300 leading-relaxed">
                    Imagine standing on a hill (the loss curve). Gradient descent helps
                    you move step by step toward the bottom of the hill — the lowest loss.
                    Each step size is controlled by the <strong>learning rate</strong>.
                    Over time, as you move downhill, the model learns the best slope (
                    <strong>m</strong>) and intercept (<strong>c</strong>) to fit the
                    data.
                </p>
                <h3 className="text-xl font-semibold mt-6 mb-2">Using Gradient Descent in TensorFlow:</h3>
  <p className="mb-4">
    TensorFlow provides built-in optimizers that use gradient descent internally. Below is
    a simple example using TensorFlow to fit a linear model:
  </p>

  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-blue-400 mb-6">
    {`import tensorflow as tf

# Training data
X = tf.constant([1.0, 2.0, 3.0, 4.0])
y = tf.constant([2.0, 4.0, 6.0, 8.0])

# Model parameters
m = tf.Variable(0.1)
c = tf.Variable(0.1)

# Learning rate
alpha = 0.01

# Gradient Descent training loop
for epoch in range(1000):
    with tf.GradientTape() as tape:
        y_pred = m * X + c
        loss = tf.reduce_mean(tf.square(y - y_pred))  # Mean Squared Error
    
    # Compute gradients
    gradients = tape.gradient(loss, [m, c])

    # Update parameters
    m.assign_sub(alpha * gradients[0])
    c.assign_sub(alpha * gradients[1])

print(f"Trained values: m = {m.numpy():.4f}, c = {c.numpy():.4f}")`}
  </pre>

  <p className="mb-6">
    TensorFlow automatically handles the differentiation using <code>tf.GradientTape</code>.
    In practice, you don’t need to manually update weights — you can use built-in optimizers like:
  </p>

  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-blue-400">
    {`optimizer = tf.keras.optimizers.SGD(learning_rate=0.01)
optimizer.minimize(loss_fn, var_list=[m, c])`}
  </pre>

  <p className="mt-6">
    Advanced variants such as <strong>Adam</strong>, <strong>RMSProp</strong>, and
    <strong>Adagrad</strong> build on the basic gradient descent idea to achieve faster and
    more stable convergence in complex neural networks.
  </p>
            </div>
        </div>
    );
}
