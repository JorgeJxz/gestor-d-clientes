import { useState } from 'react'
import './App.css'

function App() {
  const [clients, setClients] = useState([
    { id: 1, name: "Juan" },
    { id: 2, name: "María" },
    { id: 3, name: "Carlos" },
  ]);

  return (
    <>
      <div>
        <h1>Clientes</h1>
         <ul>
          {clients.map((client)=>{
            return <li key={client.id}>{client.name}</li>;
            })}

         </ul>
      </div>
    
    </>
  )
}

export default App
