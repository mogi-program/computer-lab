import React from 'react';

export default function PartCategoryTabs({ categories, activeTab, selectedParts, onSelectTab }) {
    return (
        <div style={styles.tabContainer}>
            {categories.map((category) => {
                const isSelected = Boolean(selectedParts[category]);
                const isActive = activeTab === category;
                return (
                    <button
                        key={category}
                        onClick={() => onSelectTab(category)}
                        style={{
                            ...styles.tab,
                            backgroundColor: isActive ? '#2563eb' : '#f1f5f9',
                            color: isActive ? '#fff' : '#1e293b',
                        }}
                    >
                        {category} {isSelected && '✔'}
                    </button>
                );
            })}
        </div>
    );
}

const styles = {
    tabContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '16px',
    },
    tab: {
        padding: '10px 18px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '14px',
    },
};