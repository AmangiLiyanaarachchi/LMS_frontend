import React, { useState, useEffect } from 'react';
import { getAllBackups } from '../../services/api/Backups';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';

function AdminbackupsPage() {
    const [backups, setBackups] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBackups = async () => {
            try {
                const response = await getAllBackups();
                if (response.status === 200) {
                    setBackups(response.data.backups);
                } else {
                    setError('Failed to fetch backups,Please refresh the page');
                }
            } catch (error) {
                setError('An error occurred while fetching backups, Please refresh the page');
                console.log(error);
            }
        };

        fetchBackups();
    }, []);

    return (
        <AdminDashboardLayout>
            <div className="p-6 bg-white rounded-lg shadow-md">
                <h1 className="text-2xl font-semibold mb-4">Backups</h1>
                {error && <div className="mb-4 text-red-500">{error}</div>}
                <table className="min-w-full bg-white">
                    <thead>
                        <tr>
                            <th className="px-4 py-2 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-4 py-2 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                URL
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {backups && backups.map(backup => (
                            <tr key={backup.id}>
                                <td className="px-4 py-2 border-b border-gray-200">{backup.name}</td>
                                <td className="px-4 py-2 border-b border-gray-200">
                                    <a href={backup.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                        {backup.url}
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminDashboardLayout>
    );
}

export default AdminbackupsPage;
