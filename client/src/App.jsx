import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tickets, setTickets] = useState([])

  // useEffect จะทำงานเมื่อหน้าจอถูกโหลดครั้งแรก (เหมือนการเปิดเครื่องคอมพิวเตอร์)
  useEffect(() => {
    // ดึงข้อมูลจาก Backend API ที่เราทำไว้
    fetch('http://localhost:5000/api/tickets')
      .then(response => response.json())
      .then(data => setTickets(data))
      .catch(error => console.error("Error fetching data:", error))
  }, [])

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>IT Ticket Management System</h1>
      <hr />
      <h2>Active Tickets</h2>
      <ul>
        {tickets.map(ticket => (
          <li key={ticket.id} style={{ margin: '10px 0', fontSize: '18px' }}>
            <strong>[{ticket.status}]</strong> {ticket.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App