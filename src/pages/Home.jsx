
import { useEffect, useState } from "react";
import {
  getProducts,
  updateProduct,
  deleteProduct,
} from "../services/api";
import "../App.css";
import ProductForm from "../components/ProductForm";

function getProductImage(product) {
  const name = (product.name || "").toLowerCase();

  if (name.includes("converse")) {
    return "/imagenes/converse-red.jpeg";
  }

  if (name.includes("adidas")) {
    return "/imagenes/sneakers-print.jpeg";
  }

  if (
    name.includes("sneaker") ||
    name.includes("zapatilla") ||
    name.includes("zapatos")
  ) {
    return "/imagenes/sneakers-print.jpeg";
  }

  if (
    name.includes("camiseta") ||
    name.includes("t-shirt") ||
    name.includes("tee")
  ) {
    return "/imagenes/tshirt-blue.jpeg";
  }

if (name.includes("chaqueta") || name.includes("jacket")) {
  return "/imagenes/jacket-green.jpeg";
}

  return product.image || "https://placehold.co/600x400?text=REWEAR";
}

function ProductCard({ product, onProductUpdated, onProductDeleted }) {
  const [image, setImage] = useState(getProductImage(product));
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: product.name || "",
    description: product.description || "",
    price: product.price ?? "",
    category: product.category || "",
    size: product.size || "",
    image: product.image || "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }

    if (form.price === "" || Number(form.price) < 0) {
      setError("Introduce un precio válido.");
      return;
    }

    try {
      setSaving(true);

      const updatedProduct = await updateProduct(product._id, {
        ...form,
        price: Number(form.price),
      });

      onProductUpdated({
        ...product,
        ...(updatedProduct.product || updatedProduct),
        ...form,
        price: Number(form.price),
      });

      setEditing(false);
    } catch (err) {
      setError(err.message || "No se pudo actualizar el producto.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `¿Seguro que quieres eliminar "${product.name}"?`
    );

    if (!confirmed) return;

    setError("");

    try {
      setDeleting(true);
      await deleteProduct(product._id);
      onProductDeleted(product._id);
    } catch (err) {
      setError(err.message || "No se pudo eliminar el producto.");
      setDeleting(false);
    }
  }

  return (
    <article className="product-card">
      <div className="product-image-container">
        <img
          className="product-image"
          src={image}
          alt={product.name}
          onError={() => {
            const fallback =
              product.image || "https://placehold.co/600x400?text=REWEAR";

            if (image !== fallback) {
              setImage(fallback);
            }
          }}
        />

        <button
          className="favorite-button"
          aria-label="Añadir a favoritos"
          type="button"
        >
          ♡
        </button>
      </div>

      {editing ? (
        <form className="product-info product-edit-form" onSubmit={handleSave}>
          <label>
            Nombre
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Descripción
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
            />
          </label>

          <label>
            Precio (€)
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Categoría
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
            />
          </label>

          <label>
            Talla
            <input
              name="size"
              value={form.size}
              onChange={handleChange}
            />
          </label>

          <label>
            Imagen (URL)
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="product-actions">
            <button type="submit" disabled={saving}>
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>

            <button
              type="button"
              onClick={() => {
                setForm({
                  name: product.name || "",
                  description: product.description || "",
                  price: product.price ?? "",
                  category: product.category || "",
                  size: product.size || "",
                  image: product.image || "",
                });
                setError("");
                setEditing(false);
              }}
              disabled={saving}
            >
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <div className="product-info">
          <h3>{product.name}</h3>
          <p className="product-description">{product.description}</p>

          <div className="product-meta">
            <span>{product.category}</span>
            <span>Talla {product.size}</span>
          </div>

          <p className="product-price">{product.price} €</p>

          {error && <p className="form-error">{error}</p>}

          <div className="product-actions">
            <button
              type="button"
              onClick={() => {
                setError("");
                setEditing(true);
              }}
            >
              ✏️ Editar
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Eliminando..." : "🗑️ Eliminar"}
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => {
        const productList = Array.isArray(data)
          ? data
          : data.products || [];

        // Mantiene el comportamiento anterior de mostrar
        // un solo producto por nombre.
        const uniqueProducts = productList.filter(
          (product, index, array) =>
            array.findIndex(
              (item) =>
                (item.name || "").trim().toLowerCase() ===
                (product.name || "").trim().toLowerCase()
            ) === index
        );

        setProducts(uniqueProducts);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleProductCreated(newProduct) {
    setProducts((currentProducts) => {
      const exists = currentProducts.some(
        (product) =>
          (product.name || "").trim().toLowerCase() ===
          (newProduct.name || "").trim().toLowerCase()
      );

      if (exists) return currentProducts;

      return [newProduct, ...currentProducts];
    });
  }

  function handleProductUpdated(updatedProduct) {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product._id === updatedProduct._id
          ? updatedProduct
          : product
      )
    );
  }

  function handleProductDeleted(productId) {
    setProducts((currentProducts) =>
      currentProducts.filter(
        (product) => product._id !== productId
      )
    );
  }

  return (
    <main className="rewear-page">
      <header className="site-header">
        <a className="logo" href="/">REWEAR</a>

        <div className="search-bar">
          <span>⌕</span>
          <input type="search" placeholder="Buscar en Rewear" />
        </div>

        <div className="header-actions">
          <button className="login-button">
            Regístrate o inicia sesión
          </button>
          <button className="sell-button">＋ Vende</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image">
          <img
            src="/imagenes/hero-model.webp"
            alt="Mujer descubriendo moda vintage"
          />
        </div>

        <div className="hero-content">
          <span className="hero-star">✳</span>

          <h1>
            Buenos básicos. Piezas especiales. Tu propio estilo.
          </h1>

          <p>
            Denim con carácter, camisas con detalles únicos y clásicos
            que nunca dejan de funcionar. Una selección de segunda mano
            para vestir a tu manera.
          </p>

          <a className="hero-button" href="#catalogo">
            Encuentra tu estilo
          </a>

          <span className="hero-decoration">〰</span>
        </div>
      </section>

      <div className="values-strip">
        <span>Prendas con historia</span>
        <span>Materiales con calidad</span>
        <span>Estilos sin reglas</span>
      </div>

      <section className="catalog-section" id="catalogo">
        <div className="catalog-heading">
          <h2 className="section-title">Encuentra tu estilo</h2>

          <div className="color-symbols" aria-hidden="true">
            <span>✦</span>
            <span>✦</span>
            <span>✿</span>
            <span>✳</span>
            <span>✣</span>
            <span>◢</span>
          </div>
        </div>

        {loading && <p>Cargando productos...</p>}

        {error && <p className="form-error">Error: {error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No hay productos disponibles.</p>
        )}

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onProductUpdated={handleProductUpdated}
              onProductDeleted={handleProductDeleted}
            />
          ))}
        </div>
      </section>

      <section className="publish-section">
        <ProductForm onProductCreated={handleProductCreated} />
      </section>
    </main>
  );
}

export default Home;
