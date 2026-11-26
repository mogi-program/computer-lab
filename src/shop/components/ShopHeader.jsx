import React from 'react';

export default function ShopHeader({ cartCount }) {
    return (
        <header style={styles.header}>
            <div>
                <h1 style={styles.title}>🖥️ TECH STORE 완제품 PC관</h1>
                <p style={styles.subtitle}>전문 엔지니어가 조립하고 테스트한 고성능 완제품 PC</p>
            </div>
            <div style={styles.badge}>장바구니: {cartCount}개</div>
        </header>
    );
}

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 32px',
        backgroundColor: '#1e293b',
        color: '#fff',
        borderRadius: '12px',
        marginBottom: '24px',
    },
    title: { margin: 0, fontSize: '24px' },
    subtitle: { margin: '6px 0 0', color: '#94a3b8', fontSize: '14px' },
    badge: {
        backgroundColor: '#3b82f6',
        padding: '8px 16px',
        borderRadius: '20px',
        fontWeight: 'bold',
    },
};