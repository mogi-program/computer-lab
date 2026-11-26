import React, { useState } from 'react';
import { PC_PARTS } from '../data/mockData';
import BuilderHeader from './components/BuilderHeader';
import PartCategoryTabs from './components/PartCategoryTabs';
import PartSelectorList from './components/PartSelectorList';
import BuildSummaryBox from './components/BuildSummaryBox';

const CATEGORIES = Object.keys(PC_PARTS);

export default function BuilderApp() {
    const [activeTab, setActiveTab] = useState(CATEGORIES[0]);
    const [selectedParts, setSelectedParts] = useState({});

    const handleSelectPart = (category, part) => {
        setSelectedParts((prev) => ({
            ...prev,
            [category]: part,
        }));
    };

    const handleRemovePart = (category) => {
        setSelectedParts((prev) => {
            const updated = { ...prev };
            delete updated[category];
            return updated;
        });
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
            <BuilderHeader onReset={() => setSelectedParts({})} />
            <PartCategoryTabs
                categories={CATEGORIES}
                activeTab={activeTab}
                selectedParts={selectedParts}
                onSelectTab={setActiveTab}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '24px' }}>
                <PartSelectorList
                    category={activeTab}
                    parts={PC_PARTS[activeTab]}
                    currentPart={selectedParts[activeTab]}
                    onSelectPart={handleSelectPart}
                />
                <BuildSummaryBox
                    categories={CATEGORIES}
                    selectedParts={selectedParts}
                    onRemovePart={handleRemovePart}
                />
            </div>
        </div>
    );
}