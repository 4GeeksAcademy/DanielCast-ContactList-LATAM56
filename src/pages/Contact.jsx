import { useState } from "react";
import { Link } from "react-router-dom";
import { useContacts } from "../context/ContactsContext";
import ContactCard from "../components/ContactCard";
import ConfirmModal from "../components/ConfirmModal";


export default function Contact(){
const { contacts, remove } = useContacts();
const [query, setQuery] = useState("");
const [confirmId, setConfirmId] = useState(null);


const filtered = contacts.filter(c => {
const q = query.toLowerCase();
return [c.name, c.email, c.phone, c.address].filter(Boolean).some(v => v.toLowerCase().includes(q));
});


return (
<div className="grid">
<div style={{display:'flex',gap:8,alignItems:'center'}}>
<input className="input" placeholder="Buscar…" value={query} onChange={e=>setQuery(e.target.value)} />
<Link to="/add" className="button">+ Nuevo</Link>
</div>


<div className="list">
{filtered.map(c => (
<div key={c.id} className="row">
<ContactCard contact={c} />
<div style={{display:'flex',gap:8}}>
<Link to={`/edit/${c.id}`} className="button secondary">Editar</Link>
<button className="button" style={{background:'#ff6b6b'}} onClick={()=>setConfirmId(c.id)}>Borrar</button>
</div>
</div>
))}
{filtered.length === 0 && (
<div style={{padding:16}} className="help">Sin resultados</div>
)}
</div>


{confirmId !== null && (
<ConfirmModal
title="Eliminar contacto"
message="¿Seguro que deseas eliminar este contacto? Esta acción no se puede deshacer."
onCancel={()=>setConfirmId(null)}
onConfirm={async ()=>{ await remove(confirmId); setConfirmId(null); }}
/>
)}
</div>
);
}