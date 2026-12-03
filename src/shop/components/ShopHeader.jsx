import React from 'react';

export default function ShopHeader({ cartCount, onToggleCart }) {
    const menus = ['모든 부품', '커뮤니티', '주변 기기', '나만의 컴퓨터', 'PC추천'];

    return (
        <header style={styles.wrapper}>
            <div style={styles.topBar}>
                <div style={{ width: '180px' }} />
                <h1 style={styles.logo}>로고</h1>
                <div style={styles.utilGroup}>
                    <button style={styles.utilBtn} onClick={onToggleCart}>
                        🛒 장바구니 ({cartCount})
                    </button>
                    <button style={styles.utilBtn} onClick={() => alert('로그인 창 열기')}>
                        👤 로그인
                    </button>
                </div>
            </div>
            <nav style={styles.navBar}>
                {menus.map((menu) => (
                    <span key={menu} style={styles.menuItem}>{menu}</span>
                ))}
            </nav>
        </header>
    );
}

const styles = {
    wrapper: { borderBottom: '1px solid #e2e8f0', marginBottom: '20px', backgroundColor: '#fff' },
    topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' },
    logo: { margin: 0, fontSize: '26px', fontWeight: 'bold' },
    utilGroup: { display: 'flex', gap: '8px' },
    utilBtn: {
        padding: '8px 14px',
        borderRadius: '20px',
        border: '1px solid #cbd5e1',
        backgroundColor: '#fff',
        cursor: 'pointer',
        fontSize: '13px',
    },
    navBar: {
        display: 'flex',
        gap: '28px',
        padding: '12px 16px',
        borderTop: '1px solid #f1f5f9',
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#334155',
    },
    menuItem: { cursor: 'pointer' },
};