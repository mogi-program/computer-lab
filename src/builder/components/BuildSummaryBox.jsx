import React from 'react';

export default function BuildSummaryBox({ selectedParts }) {
    const totalPrice = Object.values(selectedParts).reduce(
        (sum, part) => sum + (part ? part.price : 0),
        0
    );

    return (
        <div style={styles.bottomBar}>
            <span style={styles.totalText}>총 견적 금액 : {totalPrice.toLocaleString()}원</span>
            <div style={styles.btnGroup}>
                <button
                    style={styles.darkBtn}
                    onClick={() => alert(`총 ${totalPrice.toLocaleString()}원 견적 구매를 진행합니다.`)}
                >
                    구매
                </button>
                <button
                    style={styles.darkBtn}
                    onClick={() => alert('조립 견적이 장바구니에 담겼습니다.')}
                >
                    장바구니
                </button>
            </div>
        </div>
    );
}

const styles = {
    bottomBar: {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: '20px',
        marginTop: '20px',
    },
    totalText: { fontSize: '16px', fontWeight: 'bold' },
    btnGroup: { display: 'flex', gap: '8px' },
    darkBtn: {
        width: '110px',
        padding: '12px 0',
        backgroundColor: '#27272a',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};