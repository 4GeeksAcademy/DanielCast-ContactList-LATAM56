import { NavLink, Outlet } from "react-router-dom";
import { ContactsProvider } from "./context/ContactsContext";


export default function App(){
return (
<ContactsProvider>
<div className="app">
<header>
<div className="inner" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<NavLink className="brand" to="/">ContactList · Context + API</NavLink>
<nav style={{display:'flex',gap:8}}>
<NavLink className="button secondary" to="/">Contactos</NavLink>
<NavLink className="button" to="/add">Agregar</NavLink>
</nav>
</div>
</header>
<main>
<div className="inner">
<Outlet />
</div>
</main>
<footer style={{borderTop:'1px solid #202544',padding:'14px 20px',textAlign:'center'}}>
<small className="help">Proyecto original — Context API + 4Geeks</small>
</footer>
</div>
</ContactsProvider>
);
}