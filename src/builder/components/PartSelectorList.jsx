import React from 'react';

export default function PartSelectorList({ category, parts, currentPart, onSelectPart }) {
    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>{category} 선택</h2>
            <div style={styles.list}>
                {parts.map((part) => {
                    const isChosen = currentPart?.id === part.id;
                    return (
                        <div
                            key={part.id}
                            style={{
                                ...styles.row,
                                borderColor: isChosen ? '#2563eb' : '#e2e8f0',
                                backgroundColor: isChosen ? '#eff6ff' : '#fff',
                            }}
                        >
                            <div>
                                <div style={styles.partName}>{part.name}</div>
                                {part.socket && (
                                    <span style={styles.socketBadge}>소켓: {part.socket}</span>
                                )}
                            </div>
                            <div style={styles.right}>
                                <strong style={styles.price}>{part.price.toLocaleString()}원</strong>
                                <button
                                    style={isChosen ? styles.selectedBtn : styles.selectBtn}
                                    onClick={() => onSelectPart(category, part)}
                                >
                                    {isChosen ? '선택됨' : '담기'}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

const styles = {
    container: {
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '20px',
        backgroundColor: '#fff',
    },
    heading: { margin: '0 0 16px', fontSize: '18px' },
    list: { display: 'flex', flexDirection: 'column', gap: '12px' },
    row: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px',
        border: '2px solid #e2e8f0',
        borderRadius: '10px',
    },
    partName: { fontWeight: 'bold', fontSize: '15px', marginBottom: '4px' },
    socketBadge: {
        fontSize: '12px',
        backgroundColor: '#e2e8f0',
        padding: '2px 8px',
        borderRadius: '4px',
        color: '#475569',
    },
    right: { display: 'flex', alignItems: 'center', gap: '16px' },
    price: { fontSize: '16px' },
    selectBtn: {
        backgroundColor: '#0f172a',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    selectedBtn: {
        backgroundColor: '#2563eb',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};