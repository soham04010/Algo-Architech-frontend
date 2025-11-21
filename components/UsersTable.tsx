// frontend-dashboard/components/UsersTable.tsx
import React from 'react';

// Static data based on the Figma image
const userData = [
  { broker: 'Zenoxa (D-00000)', activePositions: '1.54 Cr', capital: '₹ 1.54 Cr', deployedStrategies: 3, activeStrategies: 2, status: 'Active', currentPML: '₹ 50.02 K', requiredCapital: '₹ 50.02 K' },
  { broker: 'Angeline (A-00000)', activePositions: '2.50 K', capital: '₹ 2.50 K', deployedStrategies: 2, activeStrategies: 2, status: 'Active', currentPML: '₹ 0.00', requiredCapital: '₹ 0.00' },
  { broker: 'Finvesta (F-00000)', activePositions: '50.02 K', capital: '₹ 50.02 K', deployedStrategies: 0, activeStrategies: 0, status: 'Pending', currentPML: '₹ 0.00', requiredCapital: '₹ 0.00' },
];

const UsersTable: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mt-10">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">Users (Brokers)</h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {['Broker', 'No. of active positions', 'Available Capital', 'Total Deployed Strategies', 'Active Strategies', 'Status', 'Current P&L', 'Required Capital'].map((header) => (
                <th
                  key={header}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {userData.map((user, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.broker}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.activePositions}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.capital}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.deployedStrategies}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.activeStrategies}</td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <span 
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                  >
                    {user.status}
                  </span>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.currentPML}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.requiredCapital}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;