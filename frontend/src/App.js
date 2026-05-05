import { useState } from "react";

const API = "http://localhost:3000";

function App() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
    categoria: "",
    tienda: "",
    es_premium: false
  });

  // 🔐 LOGIN
  const login = async () => {
  console.log("CLICK LOGIN"); // 👈 prueba

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  console.log(data);
  alert(data.msg);
};

  // 🔐 MFA
  const verifyMFA = async () => {
    const res = await fetch(`${API}/auth/verify-mfa`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code })
    });

    const data = await res.json();
    setToken(data.token);
    alert("Login completo");
  };

  // 📦 OBTENER PRODUCTOS
  const getProducts = async () => {
    const res = await fetch(`${API}/products`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    setProducts(data);
  };

  // ➕ CREAR PRODUCTO
  const createProduct = async () => {
    const res = await fetch(`${API}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    alert(data.msg);
  };

  return (
    <div style={{ padding: 20 }}>

      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>

      <h2>MFA</h2>
      <input placeholder="Código MFA" onChange={e => setCode(e.target.value)} />
      <button onClick={verifyMFA}>Verificar</button>

      <hr />

      <h2>Productos</h2>
      <button onClick={getProducts}>Ver Productos</button>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.nombre} - {p.precio}
          </li>
        ))}
      </ul>

      <hr />

      <h2>Crear Producto</h2>

      <input placeholder="Nombre" onChange={e => setForm({ ...form, nombre: e.target.value })} />
      <input placeholder="Precio" onChange={e => setForm({ ...form, precio: e.target.value })} />
      <input placeholder="Stock" onChange={e => setForm({ ...form, stock: e.target.value })} />
      <input placeholder="Categoría" onChange={e => setForm({ ...form, categoria: e.target.value })} />
      <input placeholder="Tienda" onChange={e => setForm({ ...form, tienda: e.target.value })} />

      <label>
        Premium:
        <input
          type="checkbox"
          onChange={e => setForm({ ...form, es_premium: e.target.checked })}
        />
      </label>

      <br /><br />
      <button onClick={createProduct}>Crear</button>

    </div>
  );
}

export default App;