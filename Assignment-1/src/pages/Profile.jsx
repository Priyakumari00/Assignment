import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

export default function Profile(){
  const { user } = useAuth()
  const [profile, setProfile] = useState(user || null)
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.id && typeof user.id === 'number' && user.id <= 10) {
        setLoading(true)
        try {
          const res = await fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`)
          const data = await res.json()
          setProfile(data)
        } catch (e) {
          console.error(e)
        } finally {
          setLoading(false)
        }
      }
    }
    fetchProfile()
  }, [user])

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={false} setOpen={() => {}} />
      <Topbar setOpen={() => {}} />
      <main className="p-6 md:ml-64">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">User Profile</h2>
          {loading ? <Spinner/> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-slate-500">Name</div>
                <div className="font-medium">{profile?.name || profile?.username || profile?.email}</div>

                <div className="mt-3 text-sm text-slate-500">Email</div>
                <div className="font-medium">{profile?.email}</div>

                <div className="mt-3 text-sm text-slate-500">Phone</div>
                <div className="font-medium">{profile?.phone || '—'}</div>
              </div>

              <div>
                <div className="text-sm text-slate-500">Company</div>
                <div className="font-medium">{profile?.company?.name || '—'}</div>

                <div className="mt-3 text-sm text-slate-500">Website</div>
                <div className="font-medium">{profile?.website || '—'}</div>

                <div className="mt-3 text-sm text-slate-500">Address</div>
                <div className="font-medium">{profile?.address ? `${profile.address.suite}, ${profile.address.city}` : '—'}</div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
