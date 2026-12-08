
import { useEffect, useState } from "react";
import { getProducts } from "./services/api";
import "./App.css";
import ProductForm from "./components/ProductForm";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={product.image || "https://placehold.co/600x400?text=REWEAR"}
        alt={product.name}
        onError={(event) => {
          event.currentTarget.src =
            "https://placehold.co/600x400?text=REWEAR";
        }}
      />

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-meta">
          <span>Talla {product.size}</span>
          <span>{product.condition}</span>
          <span>{product.category}</span>
        </div>

        <p className="product-price">{product.price} €</p>
      </div>
    </article>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleProductCreated(newProduct) {
    setProducts((currentProducts) => [
      newProduct,
      ...currentProducts,
    ]);
  }

  return (
    <main>
      <header>
        <div className="logo">REWEAR</div>
        <div className="tagline">
          Moda circular · Estilo consciente
        </div>
      </header>

      <section className="hero">
        <h1>
          Viste diferente.
          <br />
          Consume consciente.
        </h1>

        <p>
          Descubre prendas únicas y dale una segunda vida a la moda.
          Encuentra tu próximo tesoro en REWEAR.
        </p>
      </section>

      <ProductForm onProductCreated={handleProductCreated} />

      <section>
        <h2 className="section-title">Prendas disponibles</h2>

        {loading && <p>Cargando productos...</p>}

        {error && <p>Error: {error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No hay productos disponibles.</p>
        )}

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
