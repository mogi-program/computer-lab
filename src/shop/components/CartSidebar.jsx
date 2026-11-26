import React from 'react';

export default function CartSidebar({ cart, onRemoveItem, onClearCart }) {
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <aside style={styles.sidebar}>
            <h2 style={styles.title}>🛒 장바구니</h2>
            {cart.length === 0 ? (
                <p style={styles.empty}>장바구니가 비어 있습니다.</p>
            ) : (
                <>
                    <ul style={styles.list}>
                        {cart.map((item) => (
                            <li key={item.id} style={styles.item}>
                                <div>
                                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{item.name}</div>
                                    <div style={{ fontSize: '13px', color: '#64748b' }}>
                                        {item.price.toLocaleString()}원 × {item.qty}개
                                    </div>
                                </div>
                                <button style={styles.delBtn} onClick={() => onRemoveItem(item.id)}>
                                    삭제
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div style={styles.totalBox}>
                        <span>총 결제금액</span>
                        <strong style={{ fontSize: '20px', color: '#2563eb' }}>
                            {totalPrice.toLocaleString()}원
                        </strong>
                    </div>
                    <button
                        style={styles.orderBtn}
                        onClick={() => {
                            alert(`총 ${totalPrice.toLocaleString()}원 주문이 접수되었습니다!`);
                            onClearCart();
                        }}
                    >
                        주문하기
                    </button>
                </>
            )}
        </aside>
    );
}

const styles = {
    sidebar: {
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '20px',
        backgroundColor: '#f8fafc',
        height: 'fit-content',
    },
    title: { margin: '0 0 16px', fontSize: '18px' },
    empty: { color: '#94a3b8', fontSize: '14px' },
    list: { listStyle: 'none', padding: 0, margin: 0 },
    item: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 0',
        borderBottom: '1px solid #e2e8f0',
    },
    delBtn: {
        backgroundColor: '#ef4444',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        padding: '4px 8px',
        cursor: 'pointer',
        fontSize: '12px',
    },
    totalBox: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '16px',
        paddingTop: '12px',
    },
    orderBtn: {
        width: '100%',
        marginTop: '16px',
        padding: '12px',
        backgroundColor: '#2563eb',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 'bold',
        fontSize: '15px',
        cursor: 'pointer',
    },
};