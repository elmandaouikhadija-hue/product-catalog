
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
function App() {
  const products = [
    {
      image: "https://placehold.co/200",
      title: "Laptop HP",
      description: "Ordinateur portable HP",
      price: 5000
    },
    {
      image: "https://placehold.co/200",
      title: "Samsung Galaxy",
      description: "Smartphone Samsung",
      price: 3000
    },
    {
      image: "https://placehold.co/200",
      title: "Casque Bluetooth",
      description: "Casque sans fil",
      price: 400
    }
  ];

  return (
    <>
      <Header />
      <ProductList products={products} />
       <Footer />
    </>
  );
}

export default App;
