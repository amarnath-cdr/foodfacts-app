function FoodCard({ product }) {
  return (
    <div className="food-card">
      <img
        src={
          product.image_small_url ||
          "https://via.placeholder.com/150"
        }
        alt={product.product_name}
      />

      <h2>{product.product_name}</h2>

      <p>
        <strong>Brand:</strong>{" "}
        {product.brands || "Unknown"}
      </p>

      <p>
        Calories:{" "}
        {product.nutriments?.["energy-kcal_100g"] || "N/A"}
      </p>

      <p>
        Protein:{" "}
        {product.nutriments?.proteins_100g || "N/A"} g
      </p>

      <p>
        Carbs:{" "}
        {product.nutriments?.carbohydrates_100g || "N/A"} g
      </p>

      <p>
        Fat:{" "}
        {product.nutriments?.fat_100g || "N/A"} g
      </p>
    </div>
  );
}

export default FoodCard;