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

export default function StochasticGradientDescentPage() {
  const [learningRate, setLearningRate] = useState(0.01);
  const [epochs, setEpochs] = useState(100);
  const [m, setM] = useState(0);
  const [c, setC] = useState(0);
  const [lossHistory, setLossHistory] = useState([]);

  const X = [1, 2, 3, 4, 5, 6, 7, 8];
  const y = [3, 5, 7, 9, 11, 13, 15, 17];

  useEffect(() => {
    runSGD();
  }, [learningRate, epochs]);

  const runSGD = () => {
    let m_temp = 0;
    let c_temp = 0;
    const n = X.length;
    const lossArr= [];

    for (let epoch = 0; epoch < epochs; epoch++) {
      // Shuffle data for stochasticity
      const indices = [...Array(n).keys()].sort(() => Math.random() - 0.5);

      for (let idx of indices) {
        const xi = X[idx];
        const yi = y[idx];
        const y_pred = m_temp * xi + c_temp;

        const dm = -2 * xi * (yi - y_pred);
        const dc = -2 * (yi - y_pred);

        // Update parameters immediately for each sample
        m_temp -= learningRate * dm;
        c_temp -= learningRate * dc;
      }

      // Calculate loss after each epoch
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
        label: "Loss Over Epochs (SGD)",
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
          Stochastic Gradient Descent Visualizer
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
        <h2 className="text-2xl font-bold mb-4">What is Stochastic Gradient Descent?</h2>
        <p className="text-gray-300 mb-4 leading-relaxed">
          Stochastic Gradient Descent (SGD) updates model parameters after processing
          <strong> one sample at a time</strong>. It introduces randomness (shuffling)
          into the training process, helping the model escape local minima faster, but
          with more noise in convergence.
        </p>

        <h3 className="text-xl font-semibold mb-2">Formula:</h3>
        <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-blue-400 mb-4">
          {`m = m - α * (∂L_i/∂m)
c = c - α * (∂L_i/∂c)`}
        </pre>

        <h3 className="text-xl font-semibold mb-2">Explanation of Terms:</h3>
        <ul className="list-disc ml-6 text-gray-300 space-y-2">
          <li>
            <strong>i</strong>: The current sample index.
          </li>
          <li>
            <strong>α (alpha)</strong>: Learning rate — step size for each update.
          </li>
          <li>
            <strong>∂L_i/∂m</strong>, <strong>∂L_i/∂c</strong>: Gradients of the loss
            for a single data point.
          </li>
          <li>
            Unlike batch gradient descent, parameters are updated after every sample.
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-2">Why Use SGD?</h3>
        <ul className="list-disc ml-6 text-gray-300 space-y-2">
          <li>Faster updates (especially for large datasets).</li>
          <li>
            Introduces beneficial randomness, helping to avoid local minima.
          </li>
          <li>
            Commonly used in deep learning with momentum or adaptive optimizers like
            Adam and RMSProp.
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          Stochastic Gradient Descent in TensorFlow:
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

for epoch in range(200):
    # Shuffle the data
    idx = tf.random.shuffle(tf.range(len(X)))
    X_shuffled = tf.gather(X, idx)
    y_shuffled = tf.gather(y, idx)

    for xi, yi in zip(X_shuffled, y_shuffled):
        with tf.GradientTape() as tape:
            y_pred = m * xi + c
            loss = tf.square(yi - y_pred)
        grads = tape.gradient(loss, [m, c])
        m.assign_sub(alpha * grads[0])
        c.assign_sub(alpha * grads[1])

print(f"Trained values: m = {m.numpy():.4f}, c = {c.numpy():.4f}")`}
        </pre>

        <p className="text-gray-300">
          In practice, modern optimizers like <strong>Adam</strong> and{" "}
          <strong>RMSProp</strong> are based on stochastic gradient descent but include
          momentum and adaptive learning rate mechanisms for improved convergence.
        </p>
      </div>
    </div>
  );
}










// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { Scatter } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   PointElement,
//   LineElement, // ✅ Add this
//   LinearScale,
//   Tooltip,
//   Legend,
// } from "chart.js";

// // ✅ Register LineElement
// ChartJS.register(PointElement, LineElement, LinearScale, Tooltip, Legend);

// export default function StochasticGradientDescentPathPage() {
//   const [learningRate, setLearningRate] = useState(0.01);
//   const [epochs, setEpochs] = useState(100);
//   const [m, setM] = useState(0);
//   const [c, setC] = useState(0);
//   const [path, setPath] = useState([]);

//   const X = [1, 2, 3, 4, 5, 6, 7, 8];
//   const y = [3, 5, 7, 9, 11, 13, 15, 17];

//   useEffect(() => {
//     runSGD();
//   }, [learningRate, epochs]);

//   const runSGD = () => {
//     let m_temp = 0;
//     let c_temp = 0;
//     const n = X.length;
//     const pathArr = [{ x: m_temp, y: c_temp }];

//     for (let epoch = 0; epoch < epochs; epoch++) {
//       const indices = [...Array(n).keys()].sort(() => Math.random() - 0.5);

//       for (let idx of indices) {
//         const xi = X[idx];
//         const yi = y[idx];
//         const y_pred = m_temp * xi + c_temp;

//         const dm = -2 * xi * (yi - y_pred);
//         const dc = -2 * (yi - y_pred);

//         m_temp -= learningRate * dm;
//         c_temp -= learningRate * dc;
//       }

//       if (epoch % 2 === 0) {
//         pathArr.push({
//           x: parseFloat(m_temp.toFixed(2)),
//           y: parseFloat(c_temp.toFixed(2)),
//         });
//       }
//     }

//     setM(parseFloat(m_temp.toFixed(2)));
//     setC(parseFloat(c_temp.toFixed(2)));
//     setPath(pathArr);
//   };

//   const generateLossSurface = () => {
//     const surfacePoints = [];
//     for (let mVal = -2; mVal <= 4; mVal += 0.3) {
//       for (let cVal = -5; cVal <= 10; cVal += 0.3) {
//         const y_pred = X.map((x) => mVal * x + cVal);
//         const loss =
//           (1 / X.length) *
//           y.reduce((acc, yi, i) => acc + (yi - y_pred[i]) ** 2, 0);
//         surfacePoints.push({ x: mVal, y: cVal, loss });
//       }
//     }
//     return surfacePoints;
//   };

//   const surfacePoints = generateLossSurface();
//   const maxLoss = Math.max(...surfacePoints.map((p) => p.loss));
//   const minLoss = Math.min(...surfacePoints.map((p) => p.loss));

//   const data = {
//     datasets: [
//       {
//         label: "Loss Surface (Color Intensity)",
//         data: surfacePoints.map((p) => ({ x: p.x, y: p.y })),
//         pointBackgroundColor: surfacePoints.map(
//           (p) =>
//             `rgba(59,130,246,${
//               0.1 + 0.9 * ((p.loss - minLoss) / (maxLoss - minLoss))
//             })`
//         ),
//         pointRadius: 3,
//       },
//       {
//         label: "SGD Path",
//         data: path,
//         showLine: true,
//         borderColor: "rgb(34,197,94)",
//         borderWidth: 2,
//         pointBackgroundColor: "rgb(34,197,94)",
//         pointRadius: 5,
//       },
//     ],
//   };

//   const options = {
//     scales: {
//       x: {
//         title: { display: true, text: "Slope (m)", color: "white" },
//         grid: { color: "rgba(255,255,255,0.1)" },
//         ticks: { color: "white" },
//       },
//       y: {
//         title: { display: true, text: "Intercept (c)", color: "white" },
//         grid: { color: "rgba(255,255,255,0.1)" },
//         ticks: { color: "white" },
//       },
//     },
//     plugins: {
//       legend: {
//         labels: { color: "white" },
//       },
//     },
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-white p-10">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-3xl font-bold text-center w-full">
//           Stochastic Gradient Descent — Optimization Path
//         </h1>
//         <Link
//           href="/"
//           className="absolute left-10 border-blue-500 border-1 text-white py-2 px-4 rounded-xl transition duration-300"
//         >
//           ← Back
//         </Link>
//       </div>

//       <div className="grid md:grid-cols-2 gap-8">
//         {/* Controls */}
//         <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
//           <h2 className="text-xl mb-3 font-semibold">Parameters</h2>

//           <label className="block mb-2">Learning Rate: {learningRate}</label>
//           <input
//             type="range"
//             min="0.001"
//             max="0.1"
//             step="0.001"
//             value={learningRate}
//             onChange={(e) => setLearningRate(parseFloat(e.target.value))}
//             className="w-full"
//           />

//           <label className="block mt-4 mb-2">Epochs: {epochs}</label>
//           <input
//             type="range"
//             min="50"
//             max="1000"
//             step="10"
//             value={epochs}
//             onChange={(e) => setEpochs(parseInt(e.target.value))}
//             className="w-full"
//           />

//           <div className="mt-6 text-lg">
//             <p>
//               Final Slope (m):{" "}
//               <span className="text-blue-400 font-semibold">{m}</span>
//             </p>
//             <p>
//               Final Intercept (c):{" "}
//               <span className="text-blue-400 font-semibold">{c}</span>
//             </p>
//           </div>
//         </div>

//         {/* Path Visualization */}
//         <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
//           <h2 className="text-xl mb-3 font-semibold">
//             SGD Path to Global Minimum
//           </h2>
//           <Scatter data={data} options={options} />
//         </div>
//       </div>

//       {/* Explanation */}
//       <div className="bg-gray-800 mt-10 p-8 rounded-2xl shadow-md">
//         <h2 className="text-2xl font-bold mb-4">How the Path Works</h2>
//         <p className="text-gray-300 leading-relaxed">
//           The green line shows the trajectory of <strong>(m, c)</strong> as they
//           update during each step of stochastic gradient descent. The blue
//           field represents the loss surface, where darker areas indicate lower
//           loss values. As training progresses, the optimizer moves toward the{" "}
//           <strong>global minimum</strong> — the point of lowest loss.
//         </p>
//       </div>
//     </div>
//   );
// }
