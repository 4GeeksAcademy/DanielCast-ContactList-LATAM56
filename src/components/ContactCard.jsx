export default function ContactCard({ contact }){
return (
<div>
<div style={{fontWeight:700}}>{contact.name}</div>
<div className="help">{contact.email || ""}</div>
<div className="help">{contact.phone || ""}</div>
{contact.address && (
<div className="badge" style={{marginTop:6}}>{contact.address}</div>
)}
</div>
);
}