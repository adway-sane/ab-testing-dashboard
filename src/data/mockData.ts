// Static mock data for GitHub Pages deployment
export const mockData = {
  summary: {
    totalUsers: 15420,
    totalTests: 12,
    activeTests: 3,
    conversionRate: 12.4
  },
  testGroups: [
    {
      name: "Control",
      users: 3809,
      ctr: "6.24",
      bounceRate: "42.15",
      retention: "72.45",
      conversionRate: "8.90"
    },
    {
      name: "Variant A",
      users: 4205,
      ctr: "7.83",
      bounceRate: "35.20",
      retention: "78.90",
      conversionRate: "12.65"
    },
    {
      name: "Variant B",
      users: 3890,
      ctr: "5.67",
      bounceRate: "48.30",
      retention: "68.75",
      conversionRate: "7.45"
    }
  ],
  cohorts: [
    {
      name: "New Users",
      size: 2845,
      ctr: "5.42",
      bounceRate: "38.90",
      retention: "75.20"
    },
    {
      name: "Returning Users",
      size: 1923,
      ctr: "7.85",
      bounceRate: "28.45",
      retention: "82.60"
    },
    {
      name: "Premium Users",
      size: 1567,
      ctr: "9.20",
      bounceRate: "22.15",
      retention: "88.90"
    },
    {
      name: "Free Users",
      size: 2890,
      ctr: "4.67",
      bounceRate: "45.80",
      retention: "65.30"
    }
  ],
  timeSeriesData: generateTimeSeriesData(),
  funnelData: {
    control: [
      { stage: 'Landing', users: 10000, percentage: 100 },
      { stage: 'Sign Up', users: 3200, percentage: 32 },
      { stage: 'Onboarding', users: 2560, percentage: 80 },
      { stage: 'First Action', users: 1792, percentage: 70 },
      { stage: 'Conversion', users: 1075, percentage: 60 }
    ],
    variantA: [
      { stage: 'Landing', users: 10000, percentage: 100 },
      { stage: 'Sign Up', users: 3800, percentage: 38 },
      { stage: 'Onboarding', users: 3230, percentage: 85 },
      { stage: 'First Action', users: 2584, percentage: 80 },
      { stage: 'Conversion', users: 1679, percentage: 65 }
    ],
    variantB: [
      { stage: 'Landing', users: 10000, percentage: 100 },
      { stage: 'Sign Up', users: 2900, percentage: 29 },
      { stage: 'Onboarding', users: 2320, percentage: 80 },
      { stage: 'First Action', users: 1508, percentage: 65 },
      { stage: 'Conversion', users: 905, percentage: 60 }
    ]
  }
};

function generateTimeSeriesData() {
  const dates = [];
  
  // Generate dates for the last 30 days
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }

  return dates.map(date => ({
    date,
    control: {
      ctr: (Math.random() * 2 + 4).toFixed(2),
      bounceRate: (Math.random() * 10 + 35).toFixed(2),
      retention: (Math.random() * 10 + 70).toFixed(2)
    },
    variantA: {
      ctr: (Math.random() * 2 + 5).toFixed(2),
      bounceRate: (Math.random() * 10 + 30).toFixed(2),
      retention: (Math.random() * 10 + 75).toFixed(2)
    },
    variantB: {
      ctr: (Math.random() * 2 + 3.5).toFixed(2),
      bounceRate: (Math.random() * 10 + 40).toFixed(2),
      retention: (Math.random() * 10 + 68).toFixed(2)
    }
  }));
}
