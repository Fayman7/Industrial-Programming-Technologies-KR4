function ProductList({ products }) {
  if (products.length === 0) {
    return <p>Товаров в этой категории нет</p>;
  }

  return (
    <div>
      {products.map(product => (
        <div key={product.id} style={{
          border: '1px solid #ccc',
          margin: '10px 0',
          padding: '15px',
          borderRadius: '8px'
        }}>
          <h3>{product.name}</h3>
          <p>Цена: {product.price} ₽</p>
          <p><em>{product.category}</em></p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;