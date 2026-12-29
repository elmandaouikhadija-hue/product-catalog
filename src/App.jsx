
import Header from './components/Header';
import ProductCard from './components/ProductCard';

function App() {

  const product = {
    title: 'Laptop HP',
    description: 'Ordinateur portable HP',
    price: 4500,
    image: 'https://placehold.co/300x200?text=Laptop+HP'
  };

  return (
    <div>
      <Header />

      <div style={{ padding: '30px' }}>
        <ProductCard product={product} />
      </div>
    </div>
  );
}

export default App;
