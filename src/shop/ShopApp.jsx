import React, { useState } from 'react';
import { PREBUILT_PCS } from '../data/mockData';
import ShopHeader from './components/ShopHeader';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';

export default function ShopApp() {
    const [selectedCategory, setSelectedCategory] = useState('전체');
    const [cart, setCart] = useState([]);

    const filteredProducts =
        selectedCategory === '전체'
            ? PREBUILT_PCS
            : PREBUILT_PCS.filter((pc) => pc.category === selectedCategory);

    const handleAddToCart = (product) => {
        setCart((prev) => {
            const exists = prev.find((item) => item.id === product.id);
            if (exists) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const handleRemoveItem = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
            <ShopHeader cartCount={totalCount} />
            <CategoryFilter
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr', gap: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                    ))}
                </div>
                <CartSidebar
                    cart={cart}
                    onRemoveItem={handleRemoveItem}
                    onClearCart={() => setCart([])}
                />
            </div>
        </div>
    );
}