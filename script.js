// EcoTrack - script.js

// Elements
const form = document.getElementById("carbon-form");
const resultsSection = document.getElementById("results");
const totalEmissionText = document.getElementById("total-emission");
const chartContainer = document.getElementById("chart-container");
let pieChart;

// Emission Factors (simplified for demo)
const factors = {
  transport: 0.21, // kg CO2 per km
  electricity: 0.92, // kg CO2 per kWh
  gas: 2.3, // kg CO2 per hour
  food: 2.0, // kg CO2 per meal
  shopping: 0.5 // kg CO2 per 100 rupees
};

// Form Submit Event
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get Inputs
  const transport = parseFloat(document.getElementById("transport").value) || 0;
  const electricity = parseFloat(document.getElementById("electricity").value) || 0;
  const gas = parseFloat(document.getElementById("gas").value) || 0;
  const food = parseFloat(document.getElementById("food").value) || 0;
  const shopping = parseFloat(document.getElementById("shopping").value) || 0;

  // Calculate emissions
  const emissions = {
    Transport: transport * factors.transport,
    Electricity: electricity * factors.electricity,
    Gas: gas * factors.gas,
    Food: food * factors.food,
    Shopping: (shopping / 100) * factors.shopping
  };

  const total = Object.values(emissions).reduce((a, b) => a + b, 0);

  // Display total
  totalEmissionText.textContent = total.toFixed(2);
  resultsSection.classList.remove("hidden");
  chartContainer.classList.remove("hidden");

  // Create chart
  renderChart(emissions);
});

// Render Pie Chart
function renderChart(data) {
  const ctx = document.getElementById("emissionChart").getContext("2d");

  if (pieChart) pieChart.destroy();

  pieChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(data),
      datasets: [
        {
          data: Object.values(data),
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });
}
