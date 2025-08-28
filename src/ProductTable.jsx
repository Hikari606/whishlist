import React from "react";
import ProductRow from "./ProductRow";

export default function ProductTable({ products, remove, currency }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Stock Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan="4" className="empty">Your wishlist is empty…</td>
            </tr>
          )}
          {products.map((p) => (
            <ProductRow key={p.id} p={p} remove={remove} currency={currency} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
