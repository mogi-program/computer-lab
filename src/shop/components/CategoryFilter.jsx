import React from 'react';

const CATEGORIES = ['전체', '게이밍', '사무용', '워크스테이션'];

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
    return (
        <div style={styles.container}>
            {CATEGORIES.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onSelectCategory(cat)}
                    style={{
                        ...styles.button,
                        backgroundColor: selectedCategory === cat ? '#2563eb' : '#f1f5f9',
                        color: selectedCategory === cat ? '#fff' : '#334155',
                    }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}

const styles = {
    container: { display: 'flex', gap: '10px', marginBottom: '20px' },
    button: {
        padding: '10px 20px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '14px',
    },
};