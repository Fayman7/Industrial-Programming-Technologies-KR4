import { useState } from 'react';
import { products } from './data/products';
import Filter from './components/Filter';
import ProductList from './components/ProductList';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const categories = ['Все', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'Все'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Каталог товаров</h1>
      
      <Filter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={(e) => setSelectedCategory(e.target.value)}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;