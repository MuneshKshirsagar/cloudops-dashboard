const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();

app.use(cors());

app.get("/api/stats", async (req, res) => {
  try {
    exec("kubectl get pods -A --no-headers | wc -l", (err1, pods) => {
      exec("kubectl get deployments -A --no-headers | wc -l", (err2, deployments) => {
        exec("kubectl get nodes --no-headers | wc -l", (err3, nodes) => {
          exec("kubectl top nodes --no-headers", (err4, cpuData) => {

            let totalCpu = 0;
            let count = 0;

            cpuData.split("\n").forEach(line => {
              if (line.trim()) {
                const parts = line.trim().split(/\s+/);
                const cpuPercent = parseInt(parts[2].replace("%", ""));
                totalCpu += cpuPercent;
                count++;
              }
            });

            const avgCpu = count > 0
              ? Math.round(totalCpu / count)
              : 0;

            res.json({
              pods: parseInt(pods.trim()),
              deployments: parseInt(deployments.trim()),
              nodes: parseInt(nodes.trim()),
              cpu: `${avgCpu}%`
            });
          });
        });
      });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
