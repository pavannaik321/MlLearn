"use client";

import { useState, useEffect } from "react";
import { Scatter } from "react-chartjs-2";
import {
  Chart as ChartJS,
  PointElement,
  LineElement,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import Link from "next/link";

ChartJS.register(PointElement, LineElement, LinearScale, Tooltip, Legend);

export default function LinearRegressionPlayground() {
  const X = [1, 2, 3, 4, 5, 6, 7, 8];
  const y = [3, 5, 7, 9, 11, 13, 15, 17]; // perfect linear (y = 2x + 1)

  const [m, setM] = useState(1);
  const [c, setC] = useState(0);
  const [predY, setPredY] = useState([]);
  const [loss, setLoss] = useState(0);

  useEffect(() => {
    const y_pred = X.map((x) => m * x + c);
    setPredY(y_pred);
    const mse =
      (1 / X.length) *
      y.reduce((acc, yi, i) => acc + (yi - y_pred[i]) ** 2, 0);
    setLoss(mse.toFixed(3));
  }, [m, c]);

  const data = {
    datasets: [
      {
        label: "Data Points",
        data: X.map((xi, i) => ({ x: xi, y: y[i] })),
        backgroundColor: "rgb(59,130,246)",
        pointRadius: 6,
      },
      {
        label: "Regression Line",
        data: X.map((xi, i) => ({ x: xi, y: predY[i] })),
        borderColor: "rgb(34,197,94)",
        borderWidth: 2,
        showLine: true,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    scales: {
      x: {
        title: { display: true, text: "X", color: "white" },
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
      y: {
        title: { display: true, text: "Y", color: "white" },
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
    plugins: {
      legend: {
        labels: { color: "white" },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
               {/* Header */}
               <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-center w-full">
                Linear Regression Playground
                </h1>
                <Link
                    href="/"
                    className="absolute left-10 border-blue-500 border-1 text-white py-2 px-4 rounded-xl transition duration-300"
                >
                    ← Back
                </Link>
            </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Panel — Controls */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="text-xl mb-4 font-semibold">Adjust Parameters</h2>

          <label className="block mb-2">Slope (m): {m}</label>
          <input
            type="range"
            min="-3"
            max="3"
            step="0.1"
            value={m}
            onChange={(e) => setM(parseFloat(e.target.value))}
            className="w-full"
          />

          <label className="block mt-4 mb-2">Intercept (c): {c}</label>
          <input
            type="range"
            min="-10"
            max="10"
            step="0.5"
            value={c}
            onChange={(e) => setC(parseFloat(e.target.value))}
            className="w-full"
          />

          <div className="mt-6">
            <p className="text-lg">
              <strong>Equation:</strong> y = {m}x + {c}
            </p>
            <p className="text-lg mt-2">
              <strong>Mean Squared Error (Loss):</strong>{" "}
              <span className="text-blue-400 font-semibold">{loss}</span>
            </p>
          </div>

          <p className="text-gray-400 mt-6">
            Try changing <strong>m</strong> and <strong>c</strong> to make the
            green line overlap the blue dots perfectly — that’s when loss is at
            its minimum!
          </p>
        </div>

        {/* Right Panel — Chart */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="text-xl mb-4 font-semibold">Visualization</h2>
          <Scatter data={data} options={options} />
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-gray-800 mt-10 p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-3">What’s Happening?</h2>
        <p className="text-gray-300 leading-relaxed">
          You’re exploring the concept of <strong>Linear Regression</strong> —
          fitting a line to data points.  
          The goal is to minimize the difference between predicted and actual
          values, measured using <strong>Mean Squared Error (MSE)</strong>.
        </p>
        <p className="text-gray-400 mt-2">
          When you find the perfect slope and intercept (for this dataset, it’s
          close to <code>m = 2</code> and <code>c = 1</code>), the loss becomes
          nearly <code>0</code>.
        </p>
      </div>
      {/* Explanation Section: Linear Regression */}
<div className="bg-gray-800 mt-10 p-8 rounded-2xl shadow-md max-w-full mx-auto">
  <h2 className="text-2xl font-bold mb-4">What is Linear Regression?</h2>
  <p className="text-gray-300 mb-4 leading-relaxed">
    Linear Regression is one of the simplest and most powerful algorithms in
    machine learning. It finds the <strong>best-fit straight line</strong> through
    data points, predicting the value of a dependent variable (y) based on an
    independent variable (x).
  </p>

  <h3 className="text-xl font-semibold mb-2">Equation:</h3>
  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-blue-400 mb-4">
    {`y = m * x + c`}
  </pre>

  <h3 className="text-xl font-semibold mb-2">Explanation of Terms:</h3>
  <ul className="list-disc ml-6 text-gray-300 space-y-2">
    <li>
      <strong>y</strong>: The predicted output value (dependent variable).
    </li>
    <li>
      <strong>x</strong>: The input or feature value (independent variable).
    </li>
    <li>
      <strong>m</strong>: The slope — it represents how much <strong>y</strong> changes
      for each unit increase in <strong>x</strong>.
    </li>
    <li>
      <strong>c</strong>: The intercept — it is the value of <strong>y</strong> when{" "}
      <strong>x = 0</strong>.
    </li>
  </ul>

  <h3 className="text-xl font-semibold mt-6 mb-2">Goal:</h3>
  <p className="text-gray-300 leading-relaxed">
    The aim of Linear Regression is to find the best values of{" "}
    <strong>m</strong> and <strong>c</strong> that minimize the difference between
    predicted values (<strong>ŷ</strong>) and the actual values (<strong>y</strong>).
    This difference is measured using a <strong>loss function</strong>.
  </p>

  <h3 className="text-xl font-semibold mt-6 mb-2">Loss Function (Mean Squared Error):</h3>
  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-blue-400 mb-4">
    {`L = (1/n) * Σ(yᵢ - (m * xᵢ + c))²`}
  </pre>

  <p className="text-gray-300 leading-relaxed">
    This formula calculates the average squared difference between predicted and
    actual values. Smaller the loss, better the line fits the data.
  </p>

  <h3 className="text-xl font-semibold mt-6 mb-2">Visualization Intuition:</h3>
  <p className="text-gray-300 leading-relaxed">
    Imagine plotting points (x, y) on a graph. Linear regression tries to draw a
    straight line that is as close as possible to all these points. The perfect
    line minimizes the total squared error — that’s why we use the{" "}
    <strong>Mean Squared Error (MSE)</strong>.
  </p>

  <h3 className="text-xl font-semibold mt-6 mb-2">Manual Computation Example:</h3>
  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-blue-400 mb-4">
    {`Given: X = [1, 2, 3, 4], Y = [2, 4, 6, 8]

Step 1: Find the means of X and Y
  mean(X) = 2.5, mean(Y) = 5

Step 2: Compute slope (m)
  m = Σ((xᵢ - mean(X)) * (yᵢ - mean(Y))) / Σ((xᵢ - mean(X))²)
  m = 2

Step 3: Compute intercept (c)
  c = mean(Y) - m * mean(X)
  c = 0

Final equation: y = 2x`}
  </pre>

  <p className="text-gray-300 leading-relaxed">
    This simple example shows that the best-fit line for this dataset perfectly
    matches <strong>y = 2x</strong>.
  </p>

  <h3 className="text-xl font-semibold mt-6 mb-2">In Real-World Scenarios:</h3>
  <ul className="list-disc ml-6 text-gray-300 space-y-2">
    <li>
      Predicting <strong>house prices</strong> based on area or number of rooms.
    </li>
    <li>
      Estimating <strong>sales growth</strong> based on advertising spend.
    </li>
    <li>
      Forecasting <strong>stock prices</strong> or <strong>temperature trends</strong>.
    </li>
  </ul>

  <h3 className="text-xl font-semibold mt-6 mb-2">Using Linear Regression in Python (Scikit-learn):</h3>
  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-blue-400 mb-4">
    {`from sklearn.linear_model import LinearRegression
import numpy as np

# Training data
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([3, 5, 7, 9, 11])

# Train model
model = LinearRegression()
model.fit(X, y)

print(f"Slope (m): {model.coef_[0]:.2f}")
print(f"Intercept (c): {model.intercept_:.2f}")
print(f"Equation: y = {model.coef_[0]:.2f}x + {model.intercept_:.2f}")`}
  </pre>

  <p className="text-gray-300">
    Scikit-learn automatically calculates the best <strong>m</strong> and{" "}
    <strong>c</strong> values for you. Behind the scenes, it uses the same
    principle of minimizing the loss function.
  </p>
</div>
{/* Explanation Section: Linear Regression with TensorFlow */}
<div className="bg-gray-800 mt-10 p-8 rounded-2xl shadow-md max-w-full mx-auto">
  <h2 className="text-2xl font-bold mb-4">
    Linear Regression using TensorFlow 🚀
  </h2>

  <p className="text-gray-300 mb-4 leading-relaxed">
    TensorFlow makes Linear Regression extremely simple. You don’t have to
    manually calculate gradients or update <strong>m</strong> and{" "}
    <strong>c</strong> — TensorFlow handles it automatically using{" "}
    <code className="bg-gray-900 px-2 py-1 rounded text-blue-400">
      tf.GradientTape
    </code>{" "}
    and built-in optimizers like{" "}
    <code className="bg-gray-900 px-2 py-1 rounded text-blue-400">
      SGD
    </code>.
  </p>

  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-blue-400 mb-4">
    {`import tensorflow as tf

# Step 1: Training Data
X = tf.constant([1.0, 2.0, 3.0, 4.0])
y = tf.constant([3.0, 5.0, 7.0, 9.0])

# Step 2: Initialize model parameters
m = tf.Variable(0.0)
c = tf.Variable(0.0)

# Step 3: Define optimizer
optimizer = tf.keras.optimizers.SGD(learning_rate=0.01)

# Step 4: Training loop
for epoch in range(1000):
    with tf.GradientTape() as tape:
        y_pred = m * X + c
        loss = tf.reduce_mean(tf.square(y - y_pred))  # Mean Squared Error
    
    gradients = tape.gradient(loss, [m, c])
    optimizer.apply_gradients(zip(gradients, [m, c]))

print(f"Trained values: m = {m.numpy():.4f}, c = {c.numpy():.4f}")`}
  </pre>

  <p className="text-gray-300 leading-relaxed">
    In just a few lines of code, TensorFlow automatically performs{" "}
    <strong>differentiation</strong> and <strong>gradient descent</strong>{" "}
    optimization for you. The trained parameters <strong>m</strong> and{" "}
    <strong>c</strong> will converge close to <code>m = 2</code> and{" "}
    <code>c = 1</code> for this dataset.
  </p>

  <h3 className="text-xl font-semibold mt-6 mb-2">One-Line Training (Keras Simplified):</h3>
  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-blue-400 mb-4">
    {`import tensorflow as tf
import numpy as np

# Prepare data
X = np.array([[1], [2], [3], [4]])
y = np.array([[3], [5], [7], [9]])

# Define and train model
model = tf.keras.Sequential([tf.keras.layers.Dense(1, input_shape=(1,))])
model.compile(optimizer="sgd", loss="mse")
model.fit(X, y, epochs=1000, verbose=0)

# Get parameters
weights, bias = model.layers[0].get_weights()
print(f"m = {weights[0][0]:.4f}, c = {bias[0]:.4f}")`}
  </pre>

  <p className="text-gray-300 leading-relaxed">
    Here, TensorFlow’s <strong>Keras API</strong> handles everything — from
    defining the model to optimizing it. You just specify the architecture and
    let it learn!
  </p>
</div>


    </div>
  );
}
