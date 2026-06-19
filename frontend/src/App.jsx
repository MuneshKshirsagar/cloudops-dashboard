import { useEffect, useState } from "react";
import axios from "axios";
import Charts from "./components/Charts";

function App() {
  const [stats, setStats] = useState([
    { title: "Running Pods", value: "..." },
    { title: "Deployments", value: "..." },
    { title: "Nodes", value: "..." },
    { title: "CPU Usage", value: "..." },
  ]);

  useEffect(() => {
    axios
      .get("http://13.127.183.44:5000/api/stats")
      .then((res) => {
        setStats([
          { title: "Running Pods", value: res.data.pods },
          { title: "Deployments", value: res.data.deployments },
          { title: "Nodes", value: res.data.nodes },
          { title: "CPU Usage", value: res.data.cpu },
        ]);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6">
        <h1 className="text-3xl font-bold text-cyan-400">
          CloudOps
        </h1>

        <nav className="mt-10">
          <ul className="space-y-5">
            <li className="hover:text-cyan-400 cursor-pointer">
              Dashboard
            </li>
            <li className="hover:text-cyan-400 cursor-pointer">
              Kubernetes
            </li>
            <li className="hover:text-cyan-400 cursor-pointer">
              Monitoring
            </li>
            <li className="hover:text-cyan-400 cursor-pointer">
              Deployments
            </li>
            <li className="hover:text-cyan-400 cursor-pointer">
              Settings
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h2 className="text-4xl font-bold">
          CloudOps Dashboard
        </h2>

        <p className="text-slate-400 mt-2">
          Kubernetes Cluster Monitoring
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-8">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-slate-400">
                {item.title}
              </h3>

              <p className="text-4xl font-bold mt-3 text-cyan-400">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Charts />
        </div>
      </main>
    </div>
  );
}

export default App;
