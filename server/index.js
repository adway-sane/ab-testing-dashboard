const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Generate mock A/B testing data
const generateMockData = () => {
  const testGroups = ['Control', 'Variant A', 'Variant B'];
  const cohorts = ['New Users', 'Returning Users', 'Premium Users', 'Free Users'];
  const dates = [];
  
  // Generate dates for the last 30 days
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }

  const data = {
    summary: {
      totalUsers: 15420,
      totalTests: 12,
      activeTests: 3,
      conversionRate: 12.4
    },
    testGroups: testGroups.map(group => ({
      name: group,
      users: Math.floor(Math.random() * 5000) + 1000,
      ctr: (Math.random() * 10 + 2).toFixed(2),
      bounceRate: (Math.random() * 50 + 20).toFixed(2),
      retention: (Math.random() * 30 + 60).toFixed(2),
      conversionRate: (Math.random() * 15 + 5).toFixed(2)
    })),
    cohorts: cohorts.map(cohort => ({
      name: cohort,
      size: Math.floor(Math.random() * 3000) + 500,
      ctr: (Math.random() * 8 + 3).toFixed(2),
      bounceRate: (Math.random() * 40 + 25).toFixed(2),
      retention: (Math.random() * 25 + 65).toFixed(2)
    })),
    timeSeriesData: dates.map(date => ({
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
    })),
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

  return data;
};

// Routes
app.get('/api/ab-testing/overview', (req, res) => {
  try {
    const data = generateMockData();
    res.json({
      success: true,
      data: {
        summary: data.summary,
        testGroups: data.testGroups
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/ab-testing/cohorts', (req, res) => {
  try {
    const data = generateMockData();
    res.json({
      success: true,
      data: data.cohorts
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/ab-testing/time-series', (req, res) => {
  try {
    const data = generateMockData();
    res.json({
      success: true,
      data: data.timeSeriesData
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/ab-testing/funnel', (req, res) => {
  try {
    const data = generateMockData();
    res.json({
      success: true,
      data: data.funnelData
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/ab-testing/metrics/:testGroup', (req, res) => {
  try {
    const { testGroup } = req.params;
    const data = generateMockData();
    const group = data.testGroups.find(g => g.name.toLowerCase().replace(' ', '-') === testGroup.toLowerCase());
    
    if (!group) {
      return res.status(404).json({ success: false, error: 'Test group not found' });
    }

    res.json({
      success: true,
      data: group
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'A/B Testing API is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 A/B Testing API server running on port ${PORT}`);
});

module.exports = app;
