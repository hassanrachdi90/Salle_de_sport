import React, { useEffect, useState } from 'react';
import MemberForm from './MemberForm';

const API = "http://localhost:8080/api/persons";

export default function MemberList() {
  const [members, setMembers] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = () => {
    fetch(API).then(r=>r.json()).then(setMembers).catch(console.error);
  };

  useEffect(()=>{ load(); }, []);

  const remove = (id) => {
    if (!window.confirm('Supprimer ce membre ?')) return;
    fetch(`${API}/${id}`, {method:'DELETE'}).then(()=>load());
  };

  return (
    <div>
      <MemberForm onSaved={load} editing={editing} onCancel={()=>setEditing(null)} />
      <hr />
      <h3>Liste des membres</h3>
      <table className="table">
        <thead>
          <tr><th>Id</th><th>Nom</th><th>Prénom</th><th>Abonnement</th><th>Début</th><th>Fin</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {members.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.nom}</td>
              <td>{m.prenom}</td>
              <td>{m.typeAbonnement}</td>
              <td>{m.dateDebut ? m.dateDebut : ''}</td>
              <td>{m.dateFin ? m.dateFin : ''}</td>
              <td>
                <button className="btn btn-sm btn-primary me-2" onClick={()=>setEditing(m)}>Éditer</button>
                <button className="btn btn-sm btn-danger" onClick={()=>remove(m.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
