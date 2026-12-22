import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  return (
    <main className="storefront">
      <header className="storefront__header">
        <a className="storefront__brand" href="/" aria-label="TechStore home">
          TechStore<span>.</span>
        </a>
        <p>Thoughtful finds, delivered simply.</p>
      </header>
      <ProductList />
      <footer className="storefront__footer">
        Product details and availability are provided by our catalog service.
      </footer>
    </main>
  );
}

export default App;
