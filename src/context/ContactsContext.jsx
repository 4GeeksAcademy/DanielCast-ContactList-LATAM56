import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as api from "../services/api";

const ContactsCtx = createContext(null);
export const useContacts = () => useContext(ContactsCtx);

const AGENDA_SLUG = "daniel_agenda_demo"; // cámbialo si quieres

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar contactos de la API al iniciar
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        await api.ensureAgenda(AGENDA_SLUG);
        const list = await api.listContacts(AGENDA_SLUG);
        setContacts(list);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const actions = useMemo(() => ({
    refresh: async () => {
      const list = await api.listContacts(AGENDA_SLUG);
      setContacts(list);
    },
    create: async (payload) => {
      const created = await api.createContact(AGENDA_SLUG, payload);
      setContacts(prev => [created, ...prev]);
      return created;
    },
    update: async (id, payload) => {
      const updated = await api.updateContact(AGENDA_SLUG, id, payload);
      setContacts(prev => prev.map(c => c.id === id ? updated : c));
      return updated;
    },
    remove: async (id) => {
      await api.deleteContact(AGENDA_SLUG, id);
      setContacts(prev => prev.filter(c => c.id !== id));
    },
    getById: (id) => contacts.find(c => String(c.id) === String(id)) || null,
    loading,
    error
  }), [contacts, loading, error]);

  return (
    <ContactsCtx.Provider value={{ contacts, ...actions }}>
      {children}
    </ContactsCtx.Provider>
  );
}