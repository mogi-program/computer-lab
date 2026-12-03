import React, { useState } from 'react';

const SLIDES = [
    '🔥 2026 게이밍 PC 특가 기획전 - RTX 40 시리즈 탑재',
    '💻 사무용 / 작업용 맞춤 완제품 무료 배송 이벤트',
    '🛠️ 1:1 전문가 조립 및 3년 무상 A/S 보장',
];

export default function CategoryFilter({ searchTerm, onSearchChange, onSearchSubmit }) {
    const [slideIdx, setSlideIdx] = useState(0);

    return (
        <div style={{ marginBottom: '28px' }}>
            {/* 이미지 슬라이드 배너 */}
            <div style={styles.sliderBox}>
                <button
                    style={styles.arrowBtn}
                    onClick={() => setSlideIdx((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))}
                >
                    ◀
                </button>
                <div style={styles.slideText}>{SLIDES[slideIdx]}</div>
                <button
                    style={styles.arrowBtn}
                    onClick={() => setSlideIdx((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1))}
                >
                    ▶
                </button>
            </div>

            {/* 검색바 */}
            <div style={styles.searchRow}>
                <input
                    type="text"
                    placeholder="부품, 컴퓨터 명으로 검색"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit()}
                    style={styles.searchInput}
                />
                <button style={styles.searchBtn} onClick={onSearchSubmit}>
                    검색
                </button>
            </div>
        </div>
    );
}

const styles = {
    sliderBox: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '190px',
        border: '1px solid #334155',
        borderRadius: '4px',
        padding: '0 24px',
        marginBottom: '12px',
        backgroundColor: '#f8fafc',
    },
    slideText: { fontSize: '19px', fontWeight: 'bold', color: '#1e293b' },
    arrowBtn: {
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        border: '1px solid #94a3b8',
        backgroundColor: '#fff',
        cursor: 'pointer',
    },
    searchRow: { display: 'flex', gap: '8px' },
    searchInput: {
        flex: 1,
        padding: '10px 14px',
        border: '1px solid #cbd5e1',
        borderRadius: '4px',
        textAlign: 'center',
        fontSize: '14px',
    },
    searchBtn: {
        padding: '10px 24px',
        backgroundColor: '#1e293b',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};