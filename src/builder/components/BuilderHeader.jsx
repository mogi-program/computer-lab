import React from 'react';

export default function BuilderHeader({ onReset }) {
    return (
        <header style={styles.header}>
            <div>
                <h1 style={styles.title}>🛠️ 온라인 PC 조립 견적기</h1>
                <p style={styles.subtitle}>원하는 부품을 직접 선택하고 호환성 및 실시간 견적을 확인하세요</p>
            </div>
            <button style={styles.resetBtn} onClick={onReset}>
                견적 초기화
            </button>
        </header>
    );
}

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 32px',
        backgroundColor: '#0f172a',
        color: '#fff',
        borderRadius: '12px',
        marginBottom: '24px',
    },
    title: { margin: 0, fontSize: '24px' },
    subtitle: { margin: '6px 0 0', color: '#94a3b8', fontSize: '14px' },
    resetBtn: {
        backgroundColor: '#334155',
        color: '#fff',
        border: '1px solid #475569',
        padding: '10px 16px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};