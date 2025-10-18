import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:4000/menu").then((res) => {
      setMenu(res.data);
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>☕ Fresh Coffee Menu</h1>
      <ul>
        {menu.map((item) => (
          <li key={item.id}>
            <b>{item.name}</b> — {item.price} ฿
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
