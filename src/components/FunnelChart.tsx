'use client';

import React, { useState } from 'react';

interface FunnelStage {
  stage: string;
  users: number;
  percentage: number;
}

interface FunnelData {
  control: FunnelStage[];
  variantA: FunnelStage[];
  variantB: FunnelStage[];
}

interface FunnelChartProps {
  data: FunnelData;
}

type TestGroup = 'control' | 'variantA' | 'variantB';

export default function FunnelChart({ data }: FunnelChartProps) {
  const [selectedGroup, setSelectedGroup] = useState<TestGroup>('control');

  const groupLabels = {
    control: 'Control',
    variantA: 'Variant A',
    variantB: 'Variant B'
  };

  const groupColors = {
    control: 'bg-blue-500',
    variantA: 'bg-green-500',
    variantB: 'bg-red-500'
  };

  const currentData = data[selectedGroup];

  const calculateWidth = (percentage: number) => {
    return `${percentage}%`;
  };

  const calculateDropoff = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return ((previous - current) / previous * 100).toFixed(1);
  };

  return (
    <div>
      {/* Test Group Selector */}
      <div className="mb-6">
        <div className="flex space-x-2">
          {Object.entries(groupLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedGroup(key as TestGroup)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                selectedGroup === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Funnel Visualization */}
      <div className="space-y-4">
        {currentData.map((stage, index) => (
          <div key={stage.stage} className="relative">
            <div className="flex items-center space-x-4">
              {/* Stage Label */}
              <div className="w-32 text-sm font-medium text-gray-700">
                {stage.stage}
              </div>

              {/* Funnel Bar */}
              <div className="flex-1 relative">
                <div className="bg-gray-200 rounded-full h-12 relative overflow-hidden">
                  <div
                    className={`${groupColors[selectedGroup]} h-full rounded-full transition-all duration-500 ease-out flex items-center justify-end pr-4`}
                    style={{ width: calculateWidth(stage.percentage) }}
                  >
                    <span className="text-white text-sm font-medium">
                      {stage.users.toLocaleString()}
                    </span>
                  </div>
                </div>
                
                {/* Percentage Label */}
                <div className="absolute right-0 top-0 -mt-6 text-sm text-gray-600">
                  {stage.percentage}%
                </div>
              </div>

              {/* Dropoff Indicator */}
              {index > 0 && (
                <div className="w-20 text-right">
                  <div className="text-xs text-red-600 font-medium">
                    -{calculateDropoff(stage.users, currentData[index - 1].users)}%
                  </div>
                  <div className="text-xs text-gray-500">dropoff</div>
                </div>
              )}
            </div>

            {/* Connection Line */}
            {index < currentData.length - 1 && (
              <div className="ml-32 mt-2 mb-2">
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="w-6 h-0.5 bg-gray-300 mt-1"></div>
                <div className="w-4 h-0.5 bg-gray-300 mt-1"></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-500">Total Conversion</div>
          <div className="text-2xl font-bold text-gray-900">
            {currentData[currentData.length - 1]?.percentage}%
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-500">Total Users</div>
          <div className="text-2xl font-bold text-gray-900">
            {currentData[0]?.users.toLocaleString()}
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-500">Final Conversions</div>
          <div className="text-2xl font-bold text-gray-900">
            {currentData[currentData.length - 1]?.users.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}
