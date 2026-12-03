import React, { useState } from 'react';
import { PC_PARTS } from '../data/mockData';
import BuilderHeader from './components/BuilderHeader';
import PartCategoryTabs from './components/PartCategoryTabs';
import PartSelectorList from './components/PartSelectorList';
import BuildSummaryBox from './components/BuildSummaryBox';

const CATEGORIES = ['메인보드', 'CPU', '그래픽카드', '메모리', '파워', 'CASE', 'COOLER'];

export default function BuilderApp() {
    const [activeTab, setActiveTab] = useState(CATEGORIES[0]);
    const [selectedParts, setSelectedParts] = useState({});

    const currentParts = PC_PARTS[activeTab] || [
        { id: `${activeTab}-1`, name: `${activeTab} 표준 모델 A`, price: 85000 },
        { id: `${activeTab}-2`, name: `${activeTab} 고급형 모델 B`, price: 145000 },
    ];

    const handleSelectPart = (category, part) => {
        setSelectedParts((prev) => ({
            ...prev,
            [category]: part,
        }));
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px 40px', fontFamily: 'sans-serif' }}>
            <BuilderHeader />

            {/* 한눈에 들어오는 메인 조립 프레임 */}
            <div style={styles.mainFrame}>
                <div style={styles.workspace}>
                    <PartCategoryTabs
                        categories={CATEGORIES}
                        activeTab={activeTab}
                        selectedParts={selectedParts}
                        onSelectTab={setActiveTab}
                    />
                    <PartSelectorList
                        category={activeTab}
                        parts={currentParts}
                        currentPart={selectedParts[activeTab]}
                        selectedParts={selectedParts}
                        onSelectPart={handleSelectPart}
                    />
                </div>

                <BuildSummaryBox selectedParts={selectedParts} />
            </div>
        </div>
    );
}

const styles = {
    mainFrame: {
        border: '1px solid #334155',
        borderRadius: '4px',
        padding: '24px',
        backgroundColor: '#fff',
    },
    workspace: {
        display: 'grid',
        gridTemplateColumns: '320px 1fr',
        gap: '20px',
        height: '460px',
    },
};