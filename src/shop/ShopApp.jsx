import React, { useState } from 'react';
import { PREBUILT_PCS } from '../data/mockData';
import ShopHeader from './components/ShopHeader';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';

export default function ShopApp() {
    const [searchTerm, setSearchTerm] = useState('');
    const [query, setQuery] = useState('');
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);

    const filteredProducts = PREBUILT_PCS.filter(
        (pc) =>
            pc.name.toLowerCase().includes(query.toLowerCase()) ||
            pc.specs.toLowerCase().includes(query.toLowerCase())
    );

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
        alert(`'${product.name}' 상품이 장바구니에 담겼습니다.`);
    };

    const handleRemoveItem = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px 60px', fontFamily: 'sans-serif' }}>
            <ShopHeader cartCount={totalCount} onToggleCart={() => setShowCart((prev) => !prev)} />

            {showCart && (
                <div style={{ marginBottom: '24px' }}>
                    <CartSidebar
                        cart={cart}
                        onRemoveItem={handleRemoveItem}
                        onClearCart={() => setCart([])}
                    />
                </div>
            )}

            <CategoryFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onSearchSubmit={() => setQuery(searchTerm)}
            />

            {/* 와이어프레임과 동일한 3열 그리드 */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                ))}
            </div>
        </div>
    );
}