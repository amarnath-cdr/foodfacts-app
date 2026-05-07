import { useNavigate } from "react-router-dom";

function SavedPage({
  saved,
  dispatch,
}) {
  const navigate = useNavigate();

  if (saved.length === 0) {
    return (
      <div className="page">
        <h2>Saved Items</h2>

        <p>
          You haven't saved anything yet.
        </p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>
        Saved Items ({saved.length})
      </h2>

      <div className="food-list">
        {saved.map((product) => (
          <div
            key={product.code}
            className="food-card"
          >
            <h3>
              {product.product_name}
            </h3>

            <p>{product.brands}</p>

            <button
              onClick={() =>
                navigate(
                  `/product/${product.code}`
                )
              }
            >
              View Details
            </button>

            <button
              onClick={() =>
                dispatch({
                  type: "REMOVE",
                  code: product.code,
                })
              }
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedPage;