import React, { useEffect, useMemo, useState } from "react";
import Header from "./Header";
import ProductTable from "./ProductTable";
import AddProductModal from "./AddProductModal";
function currency(n) {
  return "$" + n.toFixed(2);
}
const seed = [
  {
    id: crypto.randomUUID(),
    title:"Zara",
    description: "Awesome yellow shirt",
    price: 39.11,
    inStock: true,
    image: "https://tse2.mm.bing.net/th/id/OIP.sdK0VpQnxO_0mFXrxQjVewAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3https://media.istockphoto.com/id/1033090858/photo/smiling-girl-in-trendy-clothes-posing-at-studio.jpg?s=1024x1024&w=is&k=20&c=G6YVoSYOU2t_KeYsTQWeChOC0Yp0Nd-_9EUwI5s576o=",
  },
  {
    id: crypto.randomUUID(),
    title:"H&M",
    description: "A white t-shirt",
    price: 24.89,
    inStock: true,
    image: "https://tse2.mm.bing.net/th/id/OIP.dHU4jDRYTrFqLL1vv6teMwHaI2?r=0&rs=1&pid=ImgDetMain&o=7&rm=3https://via.placeholder.com/60x60.png?text=T2",
  },
  {
    id: crypto.randomUUID(),
    title:"Guess",
    description: "Awesome black t-shirt",
    price: 22.0,
    inStock: false,
    image: "https://i5.walmartimages.com/seo/Gildan-Black-Women-T-Shirts-Value-Pack-Shirts-Single-OR-6-12-T-shirts-T-shirt-Casual-Shirt-Basic-Plain_1db594db-3f74-44dc-8293-174995ca133b.af8505fc99abbf80c43c1d6f2f7c817a.jpeg",
  },
];

export default function App() {
  const [products, setProducts] = useState(seed);
  const [dark, setDark] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    inStock: true,
    image: "",
  });

  useEffect(() => {
    const h = (e) => {
      if (e.key === "Escape") setShowAdd(false);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const total = useMemo(
    () => products.reduce((sum, p) => sum + p.price, 0),
    [products]
  );

  const remove = (id) => setProducts((ps) => ps.filter((p) => p.id !== id));

  const clear = () => setProducts([]);


  const add = (e) => {
    e.preventDefault();
    if (!form.title || !form.price) return;
    setProducts((ps) => [
      ...ps,
      {
        id: crypto.randomUUID(),
        title: form.title,
        description: form.description,
        price: parseFloat(form.price),
        inStock: form.inStock,
        image: form.image || "https://via.placeholder.com/60x60.png?text=New",
      },
    ]);
    setForm({ title: "", description: "", price: "", inStock: true, image: "" });
    setShowAdd(false);
  };

  return (
    <div className="app">
      <Header
        productsCount={products.length}
        dark={dark}
        setDark={setDark}
        clear={clear}
        openAdd={() => setShowAdd(true)}
      />

      <ProductTable products={products} remove={remove} currency={currency} />

      {products.length > 0 && (
        <div className="subtotal">Subtotal: {currency(total)}</div>
      )}

      {showAdd && (
        <AddProductModal
          form={form}
          setForm={setForm}
          add={add}
          close={() => setShowAdd(false)}
        />
      )}
    </div>
  );
}
