document.getElementById('fileInput').addEventListener('change', handleFile);

function handleFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const text = e.target.result;
    const data = parseCSV(text);
    analyzeData(data);
  };
  reader.readAsText(file);
}

function parseCSV(text) {
  const rows = text.trim().split('\n');
  return rows.map(row => parseFloat(row.trim())).filter(num => !isNaN(num));
}

function analyzeData(data) {
  if (data.length === 0) return;

  const sum = data.reduce((a, b) => a + b, 0);
  const avg = (sum / data.length).toFixed(2);
  const min = Math.min(...data);
  const max = Math.max(...data);

  document.getElementById('results').innerHTML = `
    <p>✅ Data loaded successfully!</p>
    <p>Count: ${data.length}</p>
    <p>Average: ${avg}</p>
    <p>Min: ${min}</p>
    <p>Max: ${max}</p>
  `;

  drawChart(data);
}

function drawChart(data) {
  const ctx = document.getElementById('chart').getContext('2d');
  if (window.barChart) window.barChart.destroy();

  window.barChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map((_, i) => Item ${i + 1}),
      datasets: [{
        label: 'Values',
        data: data,
        backgroundColor: '#4e79a7'
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true } }
    }
  });
}
