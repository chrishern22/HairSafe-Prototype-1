import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_CUSTOMER, DEMO_STYLIST, SEED_APPOINTMENTS, REVIEWS } from '../data/mock.js';

// Prototype 2 mock auth + app state. `role` drives the demo role switcher:
// 'guest' | 'customer' | 'stylist'. Persisted so screenshots survive refresh.
const AppContext = createContext(null);
const LS_KEY = 'hairsafe-proto2';

const load = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; }
};

export function AppProvider({ children }) {
  const persisted = load();
  const [role, setRole] = useState(persisted.role || 'guest');
  const [savedStylistIds, setSavedStylistIds] = useState(persisted.savedStylistIds || []);
  const [quiz, setQuiz] = useState(persisted.quiz || null);          // derived quiz result
  const [appointments, setAppointments] = useState(persisted.appointments || SEED_APPOINTMENTS);
  const [myReviews, setMyReviews] = useState(persisted.myReviews || []);
  const [account, setAccount] = useState(persisted.account || null); // edited account fields
  const [stylistDraft, setStylistDraft] = useState(null);            // stylist editor mock save
  const [deleted, setDeleted] = useState(false);

  const user = useMemo(() => {
    if (role === 'customer') return { ...DEMO_CUSTOMER, ...(account || {}) };
    if (role === 'stylist') return DEMO_STYLIST;
    return null;
  }, [role, account]);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify({
      role, savedStylistIds, quiz, appointments, myReviews, account,
    }));
  }, [role, savedStylistIds, quiz, appointments, myReviews, account]);

  const loginAs = (r) => { setDeleted(false); setRole(r); };
  const logout = () => setRole('guest');
  const toggleSave = (id) =>
    setSavedStylistIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const saveQuiz = (result) => setQuiz(result);
  const addAppointment = (appt) =>
    setAppointments((a) => [...a, { ...appt, id: `a${Date.now()}`, status: 'upcoming', reminder: true, inCalendar: false }]);
  const toggleReminder = (id) =>
    setAppointments((a) => a.map((x) => (x.id === id ? { ...x, reminder: !x.reminder } : x)));
  const markInCalendar = (id) =>
    setAppointments((a) => a.map((x) => (x.id === id ? { ...x, inCalendar: true } : x)));
  const addReview = (rev) =>
    setMyReviews((r) => [{ ...rev, id: `r${Date.now()}`, author: user?.displayName || 'You', anonymous: false, createdAt: new Date().toISOString().slice(0, 10) }, ...r]);
  const updateAccount = (fields) => setAccount((a) => ({ ...(a || DEMO_CUSTOMER), ...fields }));
  const deleteAccount = () => { setDeleted(true); setRole('guest'); };
  const allReviews = [...myReviews, ...REVIEWS];

  return (
    <AppContext.Provider value={{
      role, user, loggedIn: role !== 'guest', deleted,
      savedStylistIds, quiz, appointments, myReviews, allReviews, stylistDraft,
      loginAs, logout, toggleSave, saveQuiz, addAppointment, toggleReminder,
      markInCalendar, addReview, updateAccount, deleteAccount, setStylistDraft,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
