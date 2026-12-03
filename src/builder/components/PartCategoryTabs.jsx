import React from 'react';

export default function PartCategoryTabs({ categories, activeTab, selectedParts, onSelectTab }) {
    return (
        <div style={styles.leftColumn}>
            {categories.map((category) => {
                const chosen = selectedParts[category];
                const isActive = activeTab === category;
                return (
                    <button
                        key={category}
                        onClick={() => onSelectTab(category)}
                        style={{
                            ...styles.catButton,
                            borderColor: isActive ? '#2563eb' : '#94a3b8',
                            backgroundColor: isActive ? '#eff6ff' : '#fff',
                        }}
                    >
                        <div style={styles.catTitle}>현재 선택된 {category} 겸 {category} 선택 버튼</div>
                        <div style={styles.chosenName}>
                            {chosen ? `✔ ${chosen.name}` : '미선택'}
                        </div>
                    </button>
                );
            })}
        </div>
    );
}

const styles = {
    leftColumn: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '8px',
    },
    catButton: {
        flex: 1,
        border: '1px solid #94a3b8',
        borderRadius: '4px',
        padding: '8px 12px',
        textAlign: 'center',
        cursor: 'pointer',
    },
    catTitle: { fontSize: '11px', color: '#64748b', marginBottom: '2px' },
    chosenName: {
        fontSize: '13px',
        fontWeight: 'bold',
        color: '#0f172a',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
};