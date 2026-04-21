async function searchFood() {
  const query = document.getElementById("searchInput").value;
  const resultsDiv = document.getElementById("results");
  const status = document.getElementById("status");

  if (!query) return;

  resultsDiv.innerHTML = "";
  status.innerText = "Loading...";

  try {
    const res = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=true`
    );

    const data = await res.json();

    const products = data.products.filter(
      (p) => p.product_name && p.product_name.trim() !== ""
    );

    if (products.length === 0) {
      status.innerText = "No results found 😢";
      return;
    }

    status.innerText = "";

    products.slice(0, 10).forEach((product) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.image_small_url || 'https://via.placeholder.com/100'}" />
        <h3>${product.product_name}</h3>
        <p>${product.brands || "Unknown Brand"}</p>
        <p>Calories: ${product.nutriments?.["energy-kcal_100g"] || "N/A"}</p>
        <p>Protein: ${product.nutriments?.proteins_100g || "N/A"}</p>
        <p>Carbs: ${product.nutriments?.carbohydrates_100g || "N/A"}</p>
        <p>Fat: ${product.nutriments?.fat_100g || "N/A"}</p>
      `;

      resultsDiv.appendChild(card);
    });

  } catch (error) {
    status.innerText = "Error fetching data ❌";
    console.error(error);
  }
}