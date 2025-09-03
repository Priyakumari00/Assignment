import { useState } from 'react'
import Button from './components/Button/Button'
import Modal from './components/Modal/Modal'
import FormInput from './components/FormInput/FormInput'
import Card from './components/Card/Card'
import Table from './components/Table/Table'

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '' })

  const tableColumns = ['Name', 'Email', 'Occupation', 'Status']

  const tableData = [
    { Name: 'Priya', Email: 'priya@example.com', Occupation: 'Student', Status: 'Active' },
    { Name: 'Madan', Email: 'rahul@example.com', Occupation: 'Developer', Status: 'Inactive' },
    { Name: 'Anita', Email: 'anita@example.com', Occupation: 'Designer', Status: 'Active' },
    { Name: 'Ayushi', Email: 'ayushi@example.com', Occupation: 'Designer', Status: 'Inactive' },
  ]

const totalUsers = tableData.length
const activeUsers = tableData.filter(user => user.Status === "Active").length
const inactiveUsers = tableData.filter(user => user.Status === "Inactive").length

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 p-6 font-sans">
      
      {/* Page Heading */}
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-indigo-600 drop-shadow-sm">
        Reusable Components Demonstration!
      </h1>

      {/* Modal Trigger */}
      <div className="text-center mb-6">
        <Button label="Open Modal" onClick={() => setModalOpen(true)} />
      </div>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="User Form">
        <FormInput
          label="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <FormInput
          label="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <Button
          label="Submit"
          onClick={() => alert(JSON.stringify(formData))}
          variant="secondary"
        />
      </Modal>

      <div className="mt-6 flex justify-center gap-4">
  <Card title="Total Users" value={totalUsers} />
  <Card title="Active Users" value={activeUsers} />
  <Card title="Inactive Users" value={inactiveUsers} />
</div>

      {/* Table Section */}
      <div className="mt-8 flex justify-center"> 
  <div className="w-full max-w-md"> 
    <h2 className="text-lg md:text-xl font-semibold mb-2 text-indigo-600 border-b border-indigo-300 pb-1 text-center">
      User Table
    </h2>
    <Table columns={tableColumns} data={tableData} />
  </div>
</div>


    </div>
  )
}

export default App
