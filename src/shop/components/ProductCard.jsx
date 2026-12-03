import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
    return (
        <div style={styles.card}>
            <div style={styles.imageBox}>🖥️ PC 이미지</div>
            <h3 style={styles.name}>{product.name}</h3>
            <p style={styles.specs}>{product.specs}</p>
            <p style={styles.price}>가격 : {product.price.toLocaleString()}원</p>
            <div style={styles.btnRow}>
                <button
                    style={styles.btn}
                    onClick={() => alert(`'${product.name}' 바로 구매를 진행합니다.`)}
                >
                    구매
                </button>
                <button style={styles.btn} onClick={() => onAddToCart(product)}>
                    장바구니
                </button>
            </div>
        </div>
    );
}

const styles = {
    card: {
        border: '1px solid #64748b',
        borderRadius: '4px',
        padding: '18px',
        textAlign: 'center',
        backgroundColor: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    imageBox: {
        height: '140px',
        backgroundColor: '#f1f5f9',
        border: '1px solid #cbd5e1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#64748b',
        marginBottom: '14px',
    },
    name: { margin: '0 0 10px', fontSize: '17px' },
    specs: { margin: '0 0 14px', fontSize: '13px', color: '#475569', lineHeight: '1.5' },
    price: { margin: '0 0 16px', fontWeight: 'bold', fontSize: '15px' },
    btnRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' },
    btn: {
        padding: '11px 0',
        backgroundColor: '#27272a',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};