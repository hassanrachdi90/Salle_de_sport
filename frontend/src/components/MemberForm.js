import React, { useEffect, useState } from 'react';
const API = "http://localhost:8080/api/persons";

const abonnements = [
  "musculation",
  "cardio",
  "musculation+cardio+piscine"
];

export default function MemberForm({onSaved, editing, onCancel}) {
  const [form, setForm] = useState({
    nom:'', prenom:'', email:'', telephone:'', typeAbonnement:'musculation', dateDebut:'', dateFin:''
  });

  useEffect(()=> {
    if (editing) {
      // convert dates if necessary
      setForm({...editing});
    } else {
      setForm({nom:'', prenom:'', email:'', telephone:'', typeAbonnement:'musculation', dateDebut:'', dateFin:''});
    }
  }, [editing]);

  const save = async (e) => {
    e.preventDefault();
    const method = form.id ? 'PUT' : 'POST';
    const url = form.id ? `${API}/${form.id}` : API;
    await fetch(url, {
      method,
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(form)
    });
    onSaved();
    if (onCancel) onCancel();
  };

  return (
    <form onSubmit={save}>
      <div className="row">
        <div className="col-md-3">
          <label>Nom</label>
          <input className="form-control" value={form.nom||''} onChange={e=>setForm({...form, nom:e.target.value})} />
        </div>
        <div className="col-md-3">
          <label>Prénom</label>
          <input className="form-control" value={form.prenom||''} onChange={e=>setForm({...form, prenom:e.target.value})} />
        </div>
        <div className="col-md-3">
          <label>Type d'abonnement</label>
          <select className="form-select" value={form.typeAbonnement} onChange={e=>setForm({...form, typeAbonnement:e.target.value})}>
            {abonnements.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label>Date début</label>
          <input type="date" className="form-control" value={form.dateDebut||''} onChange={e=>setForm({...form, dateDebut:e.target.value})} />
        </div>
      </div>

      <div className="row mt-2">
        <div className="col-md-3">
          <label>Date fin</label>
          <input type="date" className="form-control" value={form.dateFin||''} onChange={e=>setForm({...form, dateFin:e.target.value})} />
        </div>
        <div className="col-md-3">
          <label>Email</label>
          <input className="form-control" value={form.email||''} onChange={e=>setForm({...form, email:e.target.value})} />
        </div>
        <div className="col-md-3">
          <label>Téléphone</label>
          <input className="form-control" value={form.telephone||''} onChange={e=>setForm({...form, telephone:e.target.value})} />
        </div>
        <div className="col-md-3 d-flex align-items-end">
          <button className="btn btn-success me-2" type="submit">Enregistrer</button>
          <button type="button" className="btn btn-secondary" onClick={()=>{ setForm({nom:'', prenom:'', email:'', telephone:'', typeAbonnement:'musculation', dateDebut:'', dateFin:''}); if(onCancel) onCancel(); }}>Annuler</button>
        </div>
      </div>
    </form>
  );
}
