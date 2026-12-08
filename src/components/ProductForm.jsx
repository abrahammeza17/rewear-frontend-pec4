
import { useState } from "react";
import { createProduct } from "../services/api";

function ProductForm({ onProductCreated }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    size: "",
    category: "",
    condition: "",
    image: "",
    userId: "",
    available: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const created = await createProduct({
        ...form,
        price: Number(form.price),
      });

      onProductCreated(created);

      setForm({
        name: "",
        description: "",
        price: "",
        size: "",
        category: "",
        condition: "",
        image: "",
        userId: "",
        available: true,
      });

      setSuccess("¡Prenda publicada correctamente!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="form-section">
      <h2 className="section-title">Publica tu prenda</h2>

      <form className="product-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Nombre de la prenda" value={form.name} onChange={handleChange} required />

        <textarea name="description" placeholder="Descripción" value={form.description} onChange={handleChange} required />

        <input name="price" type="number" min="0" step="0.01" placeholder="Precio (€)" value={form.price} onChange={handleChange} required />

        <input name="size" placeholder="Talla (XS, S, M, L...)" value={form.size} onChange={handleChange} required />

        <input name="category" placeholder="Categoría" value={form.category} onChange={handleChange} required />

        <input name="condition" placeholder="Estado (nuevo, usado...)" value={form.condition} onChange={handleChange} required />

        <input name="image" type="url" placeholder="URL de imagen" value={form.image} onChange={handleChange} required />

        <input name="userId" placeholder="ID de usuario existente en MongoDB" value={form.userId} onChange={handleChange} required />

        <button type="submit" disabled={loading}>
          {loading ? "Publicando..." : "Publicar prenda"}
        </button>

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}
      </form>
    </section>
  );
}

export default ProductForm;
