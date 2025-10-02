// Spend by Category (Pie)
new Chart(document.getElementById("spendByCategory"), {
  type: "pie",
  data: {
    labels: ["IT", "Office Supplies", "Raw Materials", "Services"],
    datasets: [{
      data: [12000, 8000, 15000, 7500],
      backgroundColor: ["#4ade80", "#60a5fa", "#fbbf24", "#f87171"],
    }],
  },
});

// Requests by Status (Bar)
new Chart(document.getElementById("requestsByStatus"), {
  type: "bar",
  data: {
    labels: ["Approved", "Pending", "Rejected", "In Review"],
    datasets: [{
      label: "Requests",
      data: [85, 24, 10, 6],
      backgroundColor: ["#22c55e", "#facc15", "#ef4444", "#3b82f6"],
    }],
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } }
  }
});

// Spend Trend (Line)
new Chart(document.getElementById("spendTrend"), {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Spend ($)",
      data: [5000, 7000, 6500, 9000, 7200, 8800],
      borderColor: "#2563eb",
      backgroundColor: "#60a5fa",
      fill: true,
      tension: 0.3,
    }],
  },
});
