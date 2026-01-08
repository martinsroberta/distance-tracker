document.getElementById("calculate-button").addEventListener("click", () => {

  const km = parseFloat(document.getElementById("distance-km").value);
  const priceKm = parseFloat(document.getElementById("price-per-km").value);
  const fuelPrice = parseFloat(document.getElementById("fuel-price").value);
  const consumption = parseFloat(document.getElementById("vehicle-consumption").value);

  if (isNaN(km) || isNaN(priceKm) || isNaN(fuelPrice) || isNaN(consumption)) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  const freight = km * priceKm;
  const fuelCost = (km / consumption) * fuelPrice;
  const profit = freight - fuelCost;

  const results = document.getElementById("results");

  results.innerHTML = `
    <strong>Resultado da Entrega</strong><br><br>
    💰 Valor do Frete: <strong>R$ ${freight.toFixed(2)}</strong><br>
    ⛽ Custo com Combustível: R$ ${fuelCost.toFixed(2)}<br>
    📈 Lucro Estimado: <strong>R$ ${profit.toFixed(2)}</strong>
  `;

  results.classList.remove("hidden");
});


