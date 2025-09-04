# Assignment 2 — Reusable Components Project

## 📌 Summary
This project demonstrates **reusable React components** built with **Vite + Tailwind CSS**.  
It includes modular UI elements that can be reused across applications.  

**Components included:**
- **Button** — customizable buttons with primary & secondary variants  
- **Modal** — popup dialog with overlay and close button  
- **FormInput** — labeled input fields for forms  
- **Table** — dynamic table with Name, Email, Occupation, Status columns  
- **Card** — compact summary/statistics widget  

The project is fully responsive and styled with Tailwind CSS for a modern look.

---

## 🔗 Live Demo
View the live project here:  
[Assignment-2 Live Demo](https://your-reusable-components-link.vercel.app/)

---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Priyakumari00/Assignment_MERN.git
   cd Assignment-2
   
2. **Install dependencies**
   ```bash
   npm install

3. **Install Tailwind CSS**
   ```bash
   npm install -D tailwindcss @tailwindcss/postcss autoprefixer

4. **Run the project**
   ```bash
   npm run dev

---
**🛠 Components**

1. **Button**
   ```bash
   <Button label="Click Me" onClick={handleClick} variant="primary" />

4. **Modal**
   ```bash
   <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Demo Modal">
   <p>Modal Content Here</p>
   </Modal>

4. **FormInput**
   ```bash
   <FormInput label="Name" value={name} onChange={(e) => setName(e.target.value)} />

4. **Table**
   ```bash
   <Table columns={['Name','Email','Occupation','Status']} data={userData} />

5. 4. **Card**
   ```bash
   <Card title="Total Users" value={42} subtitle="Updated Now" />

---


