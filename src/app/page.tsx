'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Activity, 
  Target,
  RefreshCw
} from 'lucide-react';

import MetricsCard from '@/components/MetricsCard';
import TestGroupsChart from '@/components/TestGroupsChart';
import TimeSeriesChart from '@/components/TimeSeriesChart';
import CohortAnalysis from '@/components/CohortAnalysis';
import FunnelChart from '@/components/FunnelChart';

interface Summary {
  totalUsers: number;
  totalTests: number;
  activeTests: number;
  conversionRate: number;
}

interface TestGroup {
  name: string;
  users: number;
  ctr: string;
  bounceRate: string;
  retention: string;
  conversionRate: string;
}

interface Cohort {
  name: string;
  size: number;
  ctr: string;
  bounceRate: string;
  retention: string;
}

interface TimeSeriesData {
  date: string;
  control: {
    ctr: string;
    bounceRate: string;
    retention: string;
  };
  variantA: {
    ctr: string;
    bounceRate: string;
    retention: string;
  };
  variantB: {
    ctr: string;
    bounceRate: string;
    retention: string;
  };
}

interface FunnelData {
  control: Array<{
    stage: string;
    users: number;
    percentage: number;
  }>;
  variantA: Array<{
    stage: string;
    users: number;
    percentage: number;
  }>;
  variantB: Array<{
    stage: string;
    users: number;
    percentage: number;
  }>;
}

const API_BASE_URL = 'http://localhost:5000/api';

export default function Dashboard() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [testGroups, setTestGroups] = useState<TestGroup[]>([]);
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  const [funnelData, setFunnelData] = useState<FunnelData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [overviewRes, cohortsRes, timeSeriesRes, funnelRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/ab-testing/overview`),
        axios.get(`${API_BASE_URL}/ab-testing/cohorts`),
        axios.get(`${API_BASE_URL}/ab-testing/time-series`),
        axios.get(`${API_BASE_URL}/ab-testing/funnel`)
      ]);

      setSummary(overviewRes.data.data.summary);
      setTestGroups(overviewRes.data.data.testGroups);
      setCohorts(cohortsRes.data.data);
      setTimeSeriesData(timeSeriesRes.data.data);
      setFunnelData(funnelRes.data.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch dashboard data. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <RefreshCw className="h-6 w-6 animate-spin text-blue-600" />
          <span className="text-lg text-gray-600">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-4">{error}</div>
          <button
            onClick={fetchData}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Retry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">A/B Testing Dashboard</h1>
                <p className="text-sm text-gray-500">Interactive analytics and metrics visualization</p>
              </div>
            </div>
            <button
              onClick={fetchData}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Refresh Data</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricsCard
            title="Total Users"
            value={summary?.totalUsers.toLocaleString() || '0'}
            icon={<Users className="h-6 w-6" />}
            color="blue"
          />
          <MetricsCard
            title="Total Tests"
            value={summary?.totalTests.toString() || '0'}
            icon={<Target className="h-6 w-6" />}
            color="green"
          />
          <MetricsCard
            title="Active Tests"
            value={summary?.activeTests.toString() || '0'}
            icon={<Activity className="h-6 w-6" />}
            color="orange"
          />
          <MetricsCard
            title="Conversion Rate"
            value={`${summary?.conversionRate || 0}%`}
            icon={<TrendingUp className="h-6 w-6" />}
            color="purple"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Test Groups Performance */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Test Groups Performance</h2>
            <TestGroupsChart testGroups={testGroups} />
          </div>

          {/* Time Series Analysis */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance Over Time</h2>
            <TimeSeriesChart data={timeSeriesData} />
          </div>
        </div>

        {/* Cohort Analysis */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">User Cohort Analysis</h2>
          <CohortAnalysis cohorts={cohorts} />
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Conversion Funnel Analysis</h2>
          {funnelData && <FunnelChart data={funnelData} />}
        </div>
      </main>
    </div>
  );
}