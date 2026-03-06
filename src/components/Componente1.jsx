import Componente3 from "./Componente3";
import "../styles/layout.css";

function Componente1() {
  return (
    <div className="main-container">

      <div className="cards">
        <Componente3 />
        <Componente3 />
        <Componente3 />
      </div>

      <div className="footer">
        COMPONENTE UNO
      </div>

    </div>
  );
}

export default Componente1;