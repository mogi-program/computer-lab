export const PREBUILT_PCS = [
    {
        id: 'pc-1',
        name: '게이밍 프로 X1',
        category: '게이밍',
        specs: 'Ryzen 7 7800X3D / RTX 4070 Super / 32GB DDR5 / 1TB NVMe',
        price: 2150000,
        tag: '인기 1위',
    },
    {
        id: 'pc-2',
        name: '오피스 슬림 S2',
        category: '사무용',
        specs: 'Core i5-14400 / 내장 그래픽 / 16GB DDR5 / 512GB NVMe',
        price: 790000,
        tag: '가성비',
    },
    {
        id: 'pc-3',
        name: '크리에이터 스튜디오 Z9',
        category: '워크스테이션',
        specs: 'Core i9-14900K / RTX 4090 / 64GB DDR5 / 2TB NVMe',
        price: 4890000,
        tag: '최고사양',
    },
    {
        id: 'pc-4',
        name: '엔트리 게이머 E5',
        category: '게이밍',
        specs: 'Core i5-13400F / RTX 4060 / 16GB DDR4 / 512GB NVMe',
        price: 1180000,
        tag: '입문추천',
    },
];

export const PC_PARTS = {
    CPU: [
        { id: 'cpu-1', name: 'AMD 라이젠7-5세대 7800X3D', price: 540000, socket: 'AM5' },
        { id: 'cpu-2', name: '인텔 코어i7-14세대 14700K', price: 580000, socket: 'LGA1700' },
        { id: 'cpu-3', name: '인텔 코어i5-14세대 14400F', price: 260000, socket: 'LGA1700' },
    ],
    메인보드: [
        { id: 'mb-1', name: 'ASUS TUF Gaming B650-PLUS', price: 270000, socket: 'AM5' },
        { id: 'mb-2', name: 'MSI MAG B760M 박격포 II', price: 240000, socket: 'LGA1700' },
    ],
    메모리: [
        { id: 'ram-1', name: '삼성전자 DDR5-5600 16GB', price: 65000 },
        { id: 'ram-2', name: 'TeamGroup DDR5-5600 32GB (16Gx2)', price: 135000 },
    ],
    그래픽카드: [
        { id: 'gpu-1', name: '이엠텍 지포스 RTX 4060 STORM X Dual 8GB', price: 420000 },
        { id: 'gpu-2', name: '갤럭시 GALAX 지포스 RTX 4070 SUPER 12GB', price: 890000 },
        { id: 'gpu-3', name: 'MSI 지포스 RTX 4090 슈프림 X 24GB', price: 2750000 },
    ],
    SSD: [
        { id: 'ssd-1', name: 'SK하이닉스 Gold P31 M.2 NVMe 1TB', price: 115000 },
        { id: 'ssd-2', name: '삼성전자 990 PRO M.2 NVMe 2TB', price: 245000 },
    ],
    파워: [
        { id: 'psu-1', name: '마이크로닉스 Classic II 풀체인지 700W 80PLUS BRONZE', price: 85000 },
        { id: 'psu-2', name: '시소닉 NEW FOCUS GX-850 GOLD 풀모듈러 ATX3.0', price: 185000 },
    ],
};