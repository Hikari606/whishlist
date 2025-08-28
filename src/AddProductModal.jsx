import React from "react";

export default function AddProductModal({ form, setForm, add, close }) {
  return (
    <div className="modal-bg">
      <div className="modal">
        <button onClick={close} className="close">×</button>
        <h2>Add New Product</h2>
        <form onSubmit={add}>
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <label>
            <input
              type="checkbox"
              checked={form.inStock}
              onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
            />
            In Stock
          </label>
          <input
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <button type="submit" className="btn green">Add Product</button>
        </form>
      </div>
    </div>
  );
}
