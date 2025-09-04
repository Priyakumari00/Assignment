import React, { useEffect, useState } from 'react';
import { BarChart2, ListTodo, Users } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import CardWidget from '../components/CardWidget';
import Chart from '../components/Chart';
import Spinner from '../components/Spinner';

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [pRes, tRes] = await Promise.all([
          fetch('https://jsonplaceholder.typicode.com/posts?_limit=50'),
          fetch('https://jsonplaceholder.typicode.com/todos?_limit=50')
        ]);
        const [pJson, tJson] = await Promise.all([pRes.json(), tRes.json()]);
        setPosts(pJson);
        setTodos(tJson);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const counts = {};
  posts.forEach(p => { counts[p.userId] = (counts[p.userId] || 0) + 1; });
  const chartData = Object.entries(counts).slice(0, 10).map(([uid, cnt]) => ({
    name: `User ${uid}`,
    posts: cnt
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={open} setOpen={setOpen} />
      <Topbar setOpen={setOpen} />

      <main className="p-6 md:ml-64 max-w-screen-xl mx-auto">

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <CardWidget title="Posts" value={posts.length} icon={BarChart2}>
            {loading ? 'Loading…' : 'Recent posts fetched'}
          </CardWidget>
          <CardWidget title="Todos" value={todos.length} icon={ListTodo} iconColor="bg-green-100 text-green-600">
            {loading ? 'Loading…' : 'Recent todos fetched'}
          </CardWidget>
          <CardWidget title="Users" value={10} icon={Users} iconColor="bg-pink-100 text-pink-600">
            Demo users
          </CardWidget>
        </div>

        {/* Chart + Recent Posts */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border shadow-md hover:shadow-lg transition p-4">
            {loading ? <div className="p-6"><Spinner/></div> : <Chart data={chartData} />}
          </div>

          <div className="bg-white p-4 rounded-xl border shadow-md hover:shadow-lg transition">
            <h3 className="font-semibold mb-3 text-slate-800">Recent Posts</h3>
            {loading ? <Spinner/> : (
              <ul className="space-y-2 max-h-72 overflow-auto pr-1">
                {posts.slice(0,8).map((p, i) => (
                  <li key={p.id} className={`p-3 rounded-lg transition ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'} hover:bg-indigo-50`}>
                    <div className="font-medium text-slate-800">{p.title}</div>
                    <div className="text-xs text-slate-500">{p.body.slice(0,80)}…</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
