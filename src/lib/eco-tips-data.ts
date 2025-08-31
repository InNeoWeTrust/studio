
export const ECO_TIP_CATEGORIES = [
    'Energy',
    'Water',
    'Waste',
    'Transportation',
    'Food',
] as const;

export type EcoTipCategory = (typeof ECO_TIP_CATEGORIES)[number];

export type EcoTip = {
    id: string;
    category: EcoTipCategory;
    title: string;
    description: string;
};

export const MOCK_ECO_TIPS: EcoTip[] = [
    {
        id: 'tip-1',
        category: 'Energy',
        title: 'Switch to LED Bulbs',
        description: 'LED bulbs use up to 85% less energy and last up to 25 times longer than incandescent bulbs.',
    },
    {
        id: 'tip-2',
        category: 'Waste',
        title: 'Start a Compost Bin',
        description: 'Composting food scraps reduces methane emissions from landfills and enriches your soil.',
    },
    {
        id: 'tip-3',
        category: 'Transportation',
        title: 'Choose Public Transit',
        description: 'Taking a bus or train for your commute can significantly reduce your carbon footprint compared to driving alone.',
    },
    {
        id: 'tip-4',
        category: 'Water',
        title: 'Take Shorter Showers',
        description: 'Cutting just two minutes off your shower time can save up to 10 gallons of water.',
    },
    {
        id: 'tip-5',
        category: 'Food',
        title: 'Eat Less Red Meat',
        description: 'Reducing meat consumption, especially beef, is one of the most effective ways to lower your dietary carbon footprint.',
    },
    {
        id: 'tip-6',
        category: 'Energy',
        title: 'Unplug Electronics',
        description: 'Many electronics use power even when turned off. Unplug them or use a power strip to cut "phantom load."',
    },
];
