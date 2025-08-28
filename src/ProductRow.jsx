import React from "react";

export default function ProductRow({ p, remove, currency }) {
  return (
    <tr>
      <td>
        <div className="product-info">
          <div className="img-wrap">
            <img src={p.image} alt={p.title} />
            <button onClick={() => remove(p.id)} className="remove-btn">×</button>
          </div>
          <div>
            <div className="title">{p.title}</div>
            <div className="desc">{p.description}</div>
          </div>
        </div>
      </td>
      <td>{currency(p.price)}</td>
      <td>
        {p.inStock ? (
          <span className="badge green">IN STOCK</span>
        ) : (
          <span className="badge red">STOCK OUT</span>
        )}
      </td>
      <td>
        {p.inStock ? (
          <button className="btn blue">Add to Cart</button>
        ) : (
          <button className="btn gray">Contact Us</button>
        )}
      </td>
    </tr>
  );
}
