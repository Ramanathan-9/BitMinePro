// Mock data for all charts

// Area Chart Data - Bitcoin Mining Hashrate over time
export const areaChartData = [
  { name: 'Jan', hashrate: 4000, difficulty: 2400 },
  { name: 'Feb', hashrate: 4200, difficulty: 2500 },
  { name: 'Mar', hashrate: 4500, difficulty: 2700 },
  { name: 'Apr', hashrate: 4800, difficulty: 2900 },
  { name: 'May', hashrate: 5100, difficulty: 3100 },
  { name: 'Jun', hashrate: 5400, difficulty: 3300 },
  { name: 'Jul', hashrate: 5700, difficulty: 3500 },
  { name: 'Aug', hashrate: 6000, difficulty: 3700 },
  { name: 'Sep', hashrate: 6300, difficulty: 3900 },
  { name: 'Oct', hashrate: 6600, difficulty: 4100 },
  { name: 'Nov', hashrate: 6900, difficulty: 4300 },
  { name: 'Dec', hashrate: 7200, difficulty: 4500 },
];

// Bar Chart Data - Monthly Mining Rewards
export const barChartData = [
  { name: 'Jan', btcMined: 0.42, usdValue: 16800 },
  { name: 'Feb', btcMined: 0.39, usdValue: 15600 },
  { name: 'Mar', btcMined: 0.44, usdValue: 17600 },
  { name: 'Apr', btcMined: 0.41, usdValue: 16400 },
  { name: 'May', btcMined: 0.45, usdValue: 18000 },
  { name: 'Jun', btcMined: 0.40, usdValue: 16000 },
];

// Pie Chart Data - Mining Pool Distribution
export const pieChartData = [
  { name: 'Antpool', value: 400 },
  { name: 'F2Pool', value: 300 },
  { name: 'Foundry USA', value: 350 },
  { name: 'Binance Pool', value: 250 },
  { name: 'ViaBTC', value: 200 },
];

export const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

// Line Chart Data - Electricity Cost vs. BTC Price
export const lineChartData = [
  { name: 'Jan', elecCost: 1200, btcPrice: 38000 },
  { name: 'Feb', elecCost: 1150, btcPrice: 40000 },
  { name: 'Mar', elecCost: 1300, btcPrice: 42000 },
  { name: 'Apr', elecCost: 1250, btcPrice: 39000 },
  { name: 'May', elecCost: 1350, btcPrice: 41000 },
  { name: 'Jun', elecCost: 1400, btcPrice: 43000 },
];

// Radar Chart Data - Mining Hardware Performance
export const radarChartData = [
  { subject: 'Hashrate', AntminerS19: 95, WhatsMiner: 85 },
  { subject: 'Efficiency', AntminerS19: 90, WhatsMiner: 75 },
  { subject: 'Noise', AntminerS19: 60, WhatsMiner: 70 },
  { subject: 'Heat', AntminerS19: 65, WhatsMiner: 75 },
  { subject: 'Reliability', AntminerS19: 85, WhatsMiner: 80 },
  { subject: 'Cost', AntminerS19: 70, WhatsMiner: 85 },
];

// Stats Cards Data
export const mockStats = [
  {
    title: 'Active Hashrate',
    value: '145.7 TH/s',
    change: '+12.5%',
    trend: 'up',
    icon: {
      path: 'M13 10V3L4 14h7v7l9-11h-7z', // Lightning bolt for hashrate
      bgColor: 'bg-orange-500'
    }
  },
  {
    title: 'BTC Mined (30d)',
    value: '0.0875 BTC',
    change: '+5.25%',
    trend: 'up',
    icon: {
      path: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', // Bitcoin icon
      bgColor: 'bg-yellow-500'
    }
  },
  {
    title: 'Mining Efficiency',
    value: '87.5%',
    change: '-2.35%',
    trend: 'down',
    icon: {
      path: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', // Chart icon
      bgColor: 'bg-blue-500'
    }
  },
  {
    title: 'Electricity Cost',
    value: '$0.12/kWh',
    change: '+1.2%',
    trend: 'up',
    icon: {
      path: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z', // Power/electricity icon
      bgColor: 'bg-red-500'
    }
  }
];

// Bubble chart data - Mining hardware comparison
export const bubbleChartData = [
  { name: 'Antminer S19 Pro', hashrate: 110, efficiency: 30, price: 10500 },
  { name: 'Antminer S19j Pro', hashrate: 104, efficiency: 34, price: 8500 },
  { name: 'WhatsMiner M30S++', hashrate: 112, efficiency: 31, price: 9800 },
  { name: 'AvalonMiner 1246', hashrate: 90, efficiency: 38, price: 7200 },
  { name: 'Antminer S17+', hashrate: 73, efficiency: 42, price: 5500 },
  { name: 'WhatsMiner M30S', hashrate: 88, efficiency: 38, price: 6800 },
];

// TreeMap data - Mining Farm Locations and Hashrate
export const treeMapData = [
  {
    name: 'Mining Farms',
    children: [
      {
        name: 'North America',
        children: [
          { name: 'Texas Farm', size: 1250, color: '#0088FE' },
          { name: 'Wyoming Farm', size: 850, color: '#0099FF' },
          { name: 'Quebec Farm', size: 1100, color: '#00AAFF' },
        ],
      },
      {
        name: 'Europe',
        children: [
          { name: 'Iceland Farm', size: 780, color: '#00C49F' },
          { name: 'Norway Farm', size: 690, color: '#00D4AF' },
        ],
      },
      {
        name: 'Asia',
        children: [
          { name: 'Kazakhstan Farm', size: 950, color: '#FFBB28' },
          { name: 'Georgia Farm', size: 650, color: '#FFCC38' },
        ],
      },
    ],
  },
];