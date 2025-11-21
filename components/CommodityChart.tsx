// frontend-dashboard/components/CommodityChart.tsx
'use client'; 
import dynamic from 'next/dynamic';
import React from 'react';
import { CommodityData } from '@/lib/dataFetcher';

// Dynamic import for client-side rendering
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface ChartProps {
    data: CommodityData[];
}

export default function CommodityChart({ data }: ChartProps) {
  // ApexCharts expects a list of [timestamp, value] arrays.
  const seriesData = data.map(item => [new Date(item.date).getTime(), item.price]);

  const series = [{
    name: 'Commodity Price (USD)',
    data: seriesData,
  }];

  const options: ApexCharts.ApexOptions = {
    chart: {
      id: 'commodity-chart',
      toolbar: { show: false }, 
      background: '#FFFFFF',
      foreColor: '#374151',
    },
    grid: {
        borderColor: '#E5E7EB',
        strokeDashArray: 2,
    },
    xaxis: {
      type: 'datetime', 
      labels: { datetimeFormatter: { month: 'MMM \'yy' } },
      axisBorder: { show: true, color: '#E5E7EB' },
      axisTicks: { show: true, color: '#E5E7EB' },
    },
    yaxis: {
        title: { text: 'Price (USD)', style: { fontSize: '12px', color: '#6B7280' } },
    },
    tooltip: { 
        x: { format: 'MMM dd yyyy' },
        theme: 'light',
        style: {
          fontSize: '12px',
        },
    },
    stroke: { 
        curve: 'smooth', 
        width: 3, 
        colors: ['#3B82F6']
    }, 
    dataLabels: { enabled: false },
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">Global Commodity Price Index</h2>
        <Chart options={options} series={series} type="line" height={350} />
    </div>
  );
}