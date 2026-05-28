import { createRoot } from "react-dom/client";
import "./index.css";


function ChaiRecipeCard() {
  return (
  <div className="card">
      <div className="header">
        <h1 className="title">Masala Chai Recipe</h1>
        <p>The soul of every Indian kitchen</p>
      </div>
      <div className="content">
        <div className="left-section">
        <h3>Ingredients:</h3>
        <ul>
          <li>2 cups water</li>
          <li>1 cup milk</li>
          <li>2 tsp tea leaves</li>
          <li>1-2 tsp sugar </li>
          <li>1-2 cardamom pods </li>
          <li>1 small piece of ginger</li>
        </ul>
        <h3>Instructions:</h3>
        <ol>
          <li>Boil water in a saucepan.</li>
          <li>Add tea leaves, cardamom, and ginger.</li>
          <li>Add milk and sugar.</li>
        </ol>
        </div>
        <div className="right-section">
          <img className="image" src="./src/assets/chai.avif" alt="Chai Image Not Found" />
        </div>
      </div>
      <div className="footer">
        <p>Enjoy your cup of Masala Chai!</p>
      </div>
  </div>
  );
}

createRoot(document.getElementById("root")).render(<ChaiRecipeCard />);
