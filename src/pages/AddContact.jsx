import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useContacts } from "../context/ContactsContext";


const EMPTY = { name:"", email:"", phone:"", address:"" };


export default function AddContact(){
const nav = useNavigate();
const { id } = useParams();
const { getById, create, update } = useContacts();
const [form, setForm] = useState(EMPTY);


useEffect(() => {
if(id){
const c = getById(id);
if(c) setForm({ name: c.name||"", email: c.email||"", phone: c.phone||"", address: c.address||"" });
} else {
setForm(EMPTY);
}
}, [id]);


const valid = form.name.trim() && (form.email.trim() || form.phone.trim());


async function handleSubmit(e){
e.preventDefault();
if(!valid) return;
if(id) await update(id, form); else await create(form);
nav("/");
}


return (
<div className="card">
<h2 style={{marginTop:0}}>{id ? "Editar contacto" : "Agregar contacto"}</h2>
<form className="form" onSubmit={handleSubmit}>
<div>
<label>Nombre *</label>
<input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
</div>
<div>
<label>Email</label>
<input className="input" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
</div>
<div>
<label>Teléfono</label>
<input className="input" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
</div>
<div>
<label>Dirección</label>
<input className="input" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
</div>
<div className="span-2" style={{display:'flex',gap:8}}>
<button className="button" type="submit" disabled={!valid}>Guardar</button>
<button className="button secondary" type="button" onClick={()=>nav(-1)}>Cancelar</button>
</div>
</form>
</div>
);
}