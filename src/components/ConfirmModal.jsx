export default function ConfirmModal({ title, message, onConfirm, onCancel }){
return (
<div className="modal-backdrop" role="dialog" aria-modal="true">
<div className="modal">
<h3 style={{marginTop:0}}>{title}</h3>
<p>{message}</p>
<div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:14}}>
<button className="button secondary" onClick={onCancel}>Cancelar</button>
<button className="button" style={{background:'#ff6b6b'}} onClick={onConfirm}>Eliminar</button>
</div>
</div>
</div>
);
}