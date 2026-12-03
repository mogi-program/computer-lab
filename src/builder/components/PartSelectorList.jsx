import React from 'react';

export default function PartSelectorList({ category, parts, currentPart, onSelectPart }) {
    return (
        <div style={styles.rightColumn}>
            <div style={styles.listHeader}>현재 선택된 부품 종류 : {category}</div>
            <div style={styles.scrollArea}>
                {parts.map((part) => {
                    const isChosen = currentPart?.id === part.id;
                    return (
                        <div
                            key={part.id}
                            onClick={() => onSelectPart(category, part)}
                            style={{
                                ...styles.partItem,
                                backgroundColor: isChosen ? '#eff6ff' : '#fff',
                            }}
                        >
                            <div>
                                <div style={styles.partTitle}>
                                    {isChosen ? '★' : '☆'} {part.name}
                                </div>
                                <div style={styles.partSub}>
                                    {part.socket ? `지원 소켓: ${part.socket}` : '표준 규격 호환 부품'}
                                </div>
                            </div>
                            <strong style={styles.partPrice}>{part.price.toLocaleString()}원</strong>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

const styles = {
    rightColumn: {
        border: '1px solid #cbd5e1',
        borderRadius: '4px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
    },
    listHeader: {
        fontSize: '13px',
        fontWeight: 'bold',
        color: '#334155',
        paddingBottom: '12px',
        borderBottom: '1px solid #e2e8f0',
        marginBottom: '8px',
    },
    scrollArea: {
        flex: 1,
        overflowY: 'auto',
        paddingRight: '6px',
    },
    partItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 10px',
        borderBottom: '1px solid #f1f5f9',
        cursor: 'pointer',
    },
    partTitle: { fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' },
    partSub: { fontSize: '12px', color: '#94a3b8' },
    partPrice: { fontSize: '14px', color: '#1e293b' },
};