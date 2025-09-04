import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(user || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.id && typeof user.id === 'number' && user.id <= 10) {
        setLoading(true);
        try {
          const res = await fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`);
          const data = await res.json();
          setProfile(data);
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchProfile();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      <Sidebar open={false} setOpen={() => {}} />
      <Topbar setOpen={() => {}} />
      
      <main className="p-6 md:ml-64">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-lg border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">User Profile</h2>

          {loading ? (
            <div className="flex justify-center py-20">
              <Spinner />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500">Name</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {profile?.name || profile?.username || profile?.email}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="text-lg font-medium text-gray-700">{profile?.email}</div>
                </div>

                <div>
                  <div className="text-sm text-gray-500">Phone</div>
                  <div className="text-lg font-medium text-gray-700">{profile?.phone || '—'}</div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500">Company</div>
                  <div className="text-lg font-medium text-gray-700">{profile?.company?.name || '—'}</div>
                </div>

                <div>
                  <div className="text-sm text-gray-500">Website</div>
                  <div className="text-lg font-medium text-indigo-600 hover:underline">
                    {profile?.website || '—'}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-500">Address</div>
                  <div className="text-lg font-medium text-gray-700">
                    {profile?.address ? `${profile.address.suite}, ${profile.address.city}` : '—'}
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </main>
    </div>
  );
}
