import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
    return (
        <div style={styles.card}>
            <span style={styles.tag}>{product.tag}</span>
            <h3 style={styles.name}>{product.name}</h3>
            <p style={styles.category}>분류: {product.category}</p>
            <p style={styles.specs}>{product.specs}</p>
            <div style={styles.footer}>
                <strong style={styles.price}>{product.price.toLocaleString()}원</strong>
                <button style={styles.addBtn} onClick={() => onAddToCart(product)}>
                    장바구니 담기
                </button>
            </div>
        </div>
    );
}

const styles = {
    card: {
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '20px',
        backgroundColor: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    tag: {
        alignSelf: 'flex-start',
        backgroundColor: '#dbeafe',
        color: '#1d4ed8',
        padding: '4px 10px',
        borderRadius: '6px',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    name: { margin: '12px 0 4px', fontSize: '18px' },
    category: { margin: '0 0 12px', fontSize: '13px', color: '#64748b' },
    specs: {
        backgroundColor: '#f8fafc',
        padding: '10px',
        borderRadius: '6px',
        fontSize: '13px',
        color: '#334155',
        lineHeight: '1.5',
    },
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '16px',
    },
    price: { fontSize: '18px', color: '#0f172a' },
    addBtn: {
        backgroundColor: '#0f172a',
        color: '#fff',
        border: 'none',
        padding: '10px 14px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};