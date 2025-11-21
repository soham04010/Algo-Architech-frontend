// frontend-dashboard/app/page.tsx
import CommodityChart from '@/components/CommodityChart';
import UsersTable from '@/components/UsersTable';
import { getChartData } from '@/lib/dataFetcher'; // Import the fetcher
import { Fragment } from 'react';

// Helper component for Stat Cards (can be moved to its own file later)
const StatCard: React.FC<{ title: string; value: string; footerText: string; isPositive?: boolean }> = ({ title, value, footerText, isPositive }) => {
    const valueColor = isPositive === undefined 
        ? 'text-gray-900' 
        : isPositive ? 'text-green-600' : 'text-red-600'; 
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 transition duration-300 hover:shadow-xl">
            <p className="text-sm font-medium text-gray-500 mb-2">{title}</p>
            <h2 className={`text-3xl font-bold ${valueColor} truncate`}>
                {value}
            </h2>
            <p className="text-xs text-gray-400 mt-2">
                {footerText}
            </p>
        </div>
    );
};


export default async function DashboardPage() {
    const data = await getChartData();
    
    // --- Data Calculations for Header Metrics ---
    const latestData = data.length > 0 ? data[data.length - 1] : null;
    const initialData = data.length > 1 ? data[0] : null;

    const latestPrice = latestData?.price || 0;
    const priceChange = latestData && initialData ? latestPrice - initialData.price : 0;
    const percentChange = latestData && initialData && initialData.price !== 0 
        ? (priceChange / initialData.price) * 100 
        : 0;

    const isPositive = priceChange >= 0;
    const changeSymbol = isPositive ? '▲' : '▼';
    // ------------------------------------------

    return (
        <div className="min-h-screen bg-gray-50 p-8 md:p-12">
            
            {/* 1. Top Header/Navigation (Matching Figma) */}
            <header className="mb-8 border-b border-gray-200 pb-4 flex justify-between items-center bg-white p-4 rounded-xl shadow-md">
                <div className="flex items-center">
                    <span className="text-2xl font-bold text-gray-900 mr-8">Logo</span>
                    <nav className="hidden md:flex space-x-6 text-sm">
                        <a href="#" className="text-blue-600 font-semibold border-b-2 border-blue-600">Dashboard</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">Products</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">Services</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">Contact Us</a>
                    </nav>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition">
                    Contact Us
                </button>
            </header>

            {/* 2. Metrics/Stat Card Area */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <StatCard 
                    title="Current Price" 
                    value={`$${latestPrice.toFixed(2)}`}
                    footerText={latestData ? `As of ${latestData.date}` : 'N/A'}
                />
                <StatCard 
                    title="Total Change (Full Period)" 
                    value={`${changeSymbol} ${Math.abs(priceChange).toFixed(2)}`}
                    isPositive={isPositive}
                    footerText={`(${percentChange.toFixed(2)}%)`}
                />
                <StatCard 
                    title="Period Duration" 
                    value={`${data.length} Months`}
                    footerText={data.length > 1 ? `${initialData?.date} to ${latestData?.date}` : 'Single point'}
                />
            </div>

            {/* 3. Chart Area */}
            {data.length > 0 ? (
                <CommodityChart data={data} />
            ) : (
                <div className="p-10 bg-white rounded-xl shadow-lg text-red-600 border border-red-300">
                    <p>🔴 Error: Could not load data from Django backend. Check your Django server!</p>
                </div>
            )}

            {/* 4. Description (Matching Figma) */}
            <div className="mt-8 mb-6 p-4 bg-gray-100 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-sm text-gray-600">
                    The above chart shows the global price index of all commodities in monthly, quarterly and annual temporal dimensions. 
                    (Note: The data shown is monthly index data fetched from your Django API.)
                </p>
            </div>

            {/* 5. Data Table (Matching Figma) */}
            <UsersTable />
            
        </div>
    );
}