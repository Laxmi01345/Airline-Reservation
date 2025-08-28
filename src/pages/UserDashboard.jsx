// src/pages/UserDashboard.jsx
const UserDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">My Bookings</h3>
            <p className="text-gray-600">View and manage your flight bookings</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Profile</h3>
            <p className="text-gray-600">Update your personal information</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Travel History</h3>
            <p className="text-gray-600">View your past flights</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;