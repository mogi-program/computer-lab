import React from 'react';

export default function BuildSummaryBox({ categories, selectedParts, onRemovePart }) {
    const cpu = selectedParts['CPU'];
    const mb = selectedParts['메인보드'];
    const isSocketMismatch = cpu && mb && cpu.socket !== mb.socket;

    const totalPrice = Object.values(selectedParts).reduce(
        (sum, part) => sum + (part ? part.price : 0),
        0
    );

    return (
        <aside style={styles.box}>
            <h2 style={styles.title}>📋 내 조립 견적서</h2>

            {isSocketMismatch && (
                <div style={styles.warning}>
                    ⚠️ 호환성 경고: CPU({cpu.socket})와 메인보드({mb.socket})의 소켓이 일치하지 않습니다!
                </div>
            )}

            <div style={styles.slotList}>
                {categories.map((cat) => {
                    const part = selectedParts[cat];
                    return (
                        <div key={cat} style={styles.slot}>
                            <span style={styles.catLabel}>{cat}</span>
                            {part ? (
                                <div style={styles.chosenInfo}>
                                    <span style={styles.partText}>{part.name}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <strong>{part.price.toLocaleString()}원</strong>
                                        <button style={styles.removeBtn} onClick={() => onRemovePart(cat)}>
                                            ✕
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <span style={styles.emptyText}>미선택</span>
                            )}
                        </div>
                    );
                })}
            </div>

            <div style={styles.totalRow}>
                <span>총 부품 합계</span>
                <strong style={styles.totalAmount}>{totalPrice.toLocaleString()}원</strong>
            </div>

            <button
                style={styles.submitBtn}
                disabled={totalPrice === 0 || isSocketMismatch}
                onClick={() => alert(`조립 견적(${totalPrice.toLocaleString()}원) 신청이 완료되었습니다!`)}
            >
                {isSocketMismatch ? '호환성 오류 확인 필요' : '조립 신청하기'}
            </button>
        </aside>
    );
}

const styles = {
    box: {
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '20px',
        backgroundColor: '#f8fafc',
    },
    title: { margin: '0 0 16px', fontSize: '18px' },
    warning: {
        backgroundColor: '#fef2f2',
        border: '1px solid #f87171',
        color: '#b91c1c',
        padding: '10px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: 'bold',
        marginBottom: '14px',
    },
    slotList: { display: 'flex', flexDirection: 'column', gap: '10px' },
    slot: {
        backgroundColor: '#fff',
        padding: '10px 12px',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
    },
    catLabel: { display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 'bold' },
    chosenInfo: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '4px',
        fontSize: '13px',
    },
    partText: { maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    emptyText: { fontSize: '13px', color: '#94a3b8' },
    removeBtn: {
        border: 'none',
        background: '#fee2e2',
        color: '#dc2626',
        borderRadius: '4px',
        cursor: 'pointer',
        padding: '2px 6px',
    },
    totalRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '20px',
        paddingTop: '16px',
        borderTop: '2px solid #cbd5e1',
    },
    totalAmount: { fontSize: '20px', color: '#2563eb' },
    submitBtn: {
        width: '100%',
        marginTop: '16px',
        padding: '14px',
        backgroundColor: '#16a34a',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 'bold',
        fontSize: '15px',
        cursor: 'pointer',
    },
};