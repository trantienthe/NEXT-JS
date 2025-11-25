import ProtectedRoute from '../components/ProtectedRoute';
import { useAuth } from '../hooks/useAuth';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white shadow rounded-lg p-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Thông tin cá nhân</h1>

            {user && (
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-500">ID</label>
                  <p className="mt-1 text-lg text-gray-900">{user.id}</p>
                </div>

                <div className="border-b pb-4">
                  <label className="block text-sm font-medium text-gray-500">Email</label>
                  <p className="mt-1 text-lg text-gray-900">{user.email}</p>
                </div>

                {user.name && (
                  <div className="border-b pb-4">
                    <label className="block text-sm font-medium text-gray-500">Tên</label>
                    <p className="mt-1 text-lg text-gray-900">{user.name}</p>
                  </div>
                )}
              </div>
            )}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}

