'use client';

import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { format } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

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

interface TimeSeriesChartProps {
  data: TimeSeriesData[];
}

type MetricType = 'ctr' | 'bounceRate' | 'retention';

export default function TimeSeriesChart({ data }: TimeSeriesChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('ctr');

  const metricLabels = {
    ctr: 'Click-Through Rate (%)',
    bounceRate: 'Bounce Rate (%)',
    retention: 'Retention (%)'
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
      tooltip: {
        callbacks: {
          title: function(context: Array<{ label: string }>) {
            const date = context[0].label;
            return format(new Date(date), 'MMM dd, yyyy');
          },
          label: function(context: { dataset: { label?: string }, parsed: { y: number } }) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            return `${label}: ${value}%`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#f3f4f6',
        },
        ticks: {
          callback: function(value: string | number) {
            return value + '%';
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          callback: function(value: string | number, index: number) {
            if (index % 5 === 0) {
              const date = data[index]?.date;
              return date ? format(new Date(date), 'MMM dd') : '';
            }
            return '';
          }
        }
      }
    },
  };

  const chartData = {
    labels: data.map(item => item.date),
    datasets: [
      {
        label: 'Control',
        data: data.map(item => parseFloat(item.control[selectedMetric])),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
      },
      {
        label: 'Variant A',
        data: data.map(item => parseFloat(item.variantA[selectedMetric])),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.1,
      },
      {
        label: 'Variant B',
        data: data.map(item => parseFloat(item.variantB[selectedMetric])),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.1,
      },
    ],
  };

  return (
    <div>
      {/* Metric Selector */}
      <div className="mb-4">
        <div className="flex space-x-2">
          {Object.entries(metricLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedMetric(key as MetricType)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                selectedMetric === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <Line options={options} data={chartData} />
      </div>
    </div>
  );
}
