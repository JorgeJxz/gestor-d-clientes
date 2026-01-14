import { useState } from "react";

export default function ClientList() {
  const [clients, setClients] = useState([
    { id: 1, name: "Erica" },
    { id: 2, name: "María" },
    { id: 3, name: "Carlos" },
  ]);

  return (
    <div>
      <h1>Clientes</h1>
      <ul>
        {clients.map((client) => {
          return <li key={client.id}>{client.name}</li>;
        })}
      </ul>
    </div>
  );
}