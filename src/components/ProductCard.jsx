
function ProductCard({ product }) {
  return (
    <div style={{
      width: '250px',
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '10px',
      textAlign: 'center',
      backgroundColor: 'white',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>

      <img
        src={product.image}
        alt={product.title}
        style={{
          width: '100%',
          height: '180px',
          objectFit: 'contain'
        }}
      />

      <h3>{product.title}</h3>

      <p>{product.description}</p>

      <h3 style={{ color: '#1e3a8a' }}>
        {product.price} DH
      </h3>

      <button style={{
        backgroundColor: '#1e3a8a',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}>
        Voir détails
      </button>

    </div>
  );
}

export default ProductCard;
