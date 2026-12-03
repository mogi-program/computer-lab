import React from 'react';

export default function PartSelectorList({ category, parts, currentPart, selectedParts, onSelectPart }) {
    // CPU 또는 메인보드가 이미 선택되어 있다면 기준 소켓 확인
    const requiredSocket =
        category === 'CPU'
            ? selectedParts['메인보드']?.socket
            : category === '메인보드'
                ? selectedParts['CPU']?.socket
                : null;

    return (
        <div style={styles.rightColumn}>
            <div style={styles.listHeader}>
                현재 선택된 부품 종류 : {category}
                {requiredSocket && (
                    <span style={{ color: '#2563eb', marginLeft: '8px' }}>
            (호환 소켓: {requiredSocket})
          </span>
                )}
            </div>

            <div style={styles.scrollArea}>
                {parts.map((part) => {
                    const isChosen = currentPart?.id === part.id;
                    // 기준 소켓이 있는데 현재 부품의 소켓과 다르면 비호환 처리
                    const isIncompatible = requiredSocket && part.socket && part.socket !== requiredSocket;

                    return (
                        <div
                            key={part.id}
                            onClick={() => {
                                if (isIncompatible) {
                                    alert(`소켓이 일치하지 않습니다! (필요 소켓: ${requiredSocket} / 선택 부품: ${part.socket})`);
                                    return;
                                }
                                onSelectPart(category, part);
                            }}
                            style={{
                                ...styles.partItem,
                                backgroundColor: isChosen ? '#eff6ff' : isIncompatible ? '#f8fafc' : '#fff',
                                opacity: isIncompatible ? 0.5 : 1,
                                cursor: isIncompatible ? 'not-allowed' : 'pointer',
                            }}
                        >
                            <div>
                                <div style={styles.partTitle}>
                                    {isChosen ? '★' : '☆'} {part.name}
                                    {isIncompatible && (
                                        <span style={styles.badgeError}>소켓 불일치 ({part.socket})</span>
                                    )}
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
    },
    partTitle: { fontSize: '14px', fontWeight: 'bold', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' },
    badgeError: {
        fontSize: '11px',
        color: '#dc2626',
        backgroundColor: '#fee2e2',
        padding: '2px 6px',
        borderRadius: '4px',
    },
    partSub: { fontSize: '12px', color: '#94a3b8' },
    partPrice: { fontSize: '14px', color: '#1e293b' },
};