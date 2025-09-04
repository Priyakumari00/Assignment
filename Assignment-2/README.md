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
[Live Demo](https://your-reusable-components-link.vercel.app/)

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

5. **Card**
   ```bash
   <Card title="Total Users" value={42} subtitle="Updated Now" />

---
---
**📸 Screenshot**

<img width="725" height="555" alt="Screenshot 2025-09-03 193049" src="https://github.com/user-attachments/assets/7a867bdc-0eb1-415f-ada5-46414d99ca93" />


<img width="605" height="558" alt="Screenshot 2025-09-03 193107" src="https://github.com/user-attachments/assets/31ae174a-8d50-4bd0-889f-6b09e5c1e0f2" />

---

💡 Made with ❤️ by **Priya Kumari**

---

