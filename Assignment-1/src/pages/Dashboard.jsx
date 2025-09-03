import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import CardWidget from '../components/CardWidget'
import Chart from '../components/Chart'
import Spinner from '../components/Spinner'

export default function Dashboard(){
  const [open, setOpen] = useState(false)
  const [posts, setPosts] = useState([])
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const [pRes, tRes] = await Promise.all([
          fetch('https://jsonplaceholder.typicode.com/posts?_limit=50'),
          fetch('https://jsonplaceholder.typicode.com/todos?_limit=50')
        ])
        const pJson = await pRes.json()
        const tJson = await tRes.json()
        setPosts(pJson)
        setTodos(tJson)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  
  const counts = {}
  posts.forEach(p => { counts[p.userId] = (counts[p.userId] || 0) + 1 })
  const chartData = Object.entries(counts).slice(0,10).map(([uid, cnt]) => ({ name: `User ${uid}`, posts: cnt }))

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={open} setOpen={setOpen} />
      <Topbar setOpen={setOpen} />
      <main className="p-6 md:ml-64">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <CardWidget title="Posts" value={posts.length}>{loading ? 'Loading…' : 'Recent posts fetched'}</CardWidget>
          <CardWidget title="Todos" value={todos.length}>{loading ? 'Loading…' : 'Recent todos fetched'}</CardWidget>
          <CardWidget title="Users" value={10}>Demo users</CardWidget>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            {loading ? <div className="p-6 bg-white rounded-xl"><Spinner/></div> :
              <Chart data={chartData} />
            }
          </div>

          <div className="bg-white p-4 rounded-xl border shadow-sm">
            <h3 className="font-semibold mb-2">Recent Posts</h3>
            {loading ? <Spinner/> : (
              <ul className="space-y-2 max-h-64 overflow-auto">
                {posts.slice(0,8).map(p => (
                  <li key={p.id} className="p-2 border rounded">
                    <div className="font-medium">{p.title}</div>
                    <div className="text-xs text-slate-500">{p.body.slice(0,80)}…</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
