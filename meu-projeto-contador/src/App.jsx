import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="contador-container">
      <h1>Meu Projeto Contador de Cliques</h1>
      <p>Cliques: {count}</p>
      <button className="increment-button" onClick={increment}>Aumentar</button>
      <button className="decrement-button" onClick={decrement} style={{ marginLeft: "10px" }}>Diminuir</button>
      <button className="reset-button" onClick={reset} style={{ marginLeft: "10px" }}>Resetar</button>
    </div>
  );
}
export default App;
