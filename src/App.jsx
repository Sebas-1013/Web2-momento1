import Componente1 from "./components/Componente1";
import Componente2 from "./components/Componente2";
import "./styles/layout.css";

function App() {
  return (
    <div className="layout">
      <Componente2 />
      <Componente1 />
    </div>
  );
}

export default App;