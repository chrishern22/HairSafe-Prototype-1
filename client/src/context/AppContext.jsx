import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { get, post, patch, del } from '../lib/api.js';
import { SEMANTIC_TO_NAME } from '../data/static.js';

// Live app state backed by the local API (http://localhost:3000) + Supabase.
// `role` still drives the demo role switcher for screenshots; the demo
// accounts are the seeded DB users (customer@hairsafe.local / Jasmine).
const AppContext = createContext(null);
const LS_KEY = 'hairsafe-proto2';

const DEMO_EMAILS = { customer: 'jordan@hairsafe-demo.com', stylist: 'maya@hairsafe-demo.com' };

const load = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; }
};

// Map semantic quiz ids → DB uuids using /api/reference rows.
const nameToId = (rows, name) => rows?.find((x) => x.name === name)?.id || null;
export function quizToIds(derived, reference) {
  if (!derived || !reference) return null;
  return {
    hairTypeId: nameToId(reference.hairTypes, SEMANTIC_TO_NAME.hairType[derived.hairType]),
    issueIds: derived.issues.map((i) => nameToId(reference.hairIssues, SEMANTIC_TO_NAME.issue[i])).filter(Boolean),
    specIds: derived.preferredSpecs.map((s) => nameToId(reference.specializations, SEMANTIC_TO_NAME.spec[s])).filter(Boolean),
    heatFreq: derived.heatFreq,
  };
}

export function AppProvider({ children }) {
  const persisted = load();
  const [role, setRole] = useState(persisted.role || 'guest');
  const [user, setUser] = useState(persisted.user || null);
  const [reference, setReference] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [savedStylistIds, setSavedStylistIds] = useState([]);
  const [quiz, setQuiz] = useState(persisted.quiz || null);          // { derived, ids, quizResultId? }
  const [appointments, setAppointments] = useState([]);
  const [myReviews, setMyReviews] = useState([]);
  const [deleted, setDeleted] = useState(false);

  // Load reference tables once (quiz labels ↔ DB uuids).
  useEffect(() => {
    get('/reference').then(setReference).catch((e) => setApiError(e.message));
  }, []);

  // Load per-user collections whenever a real user logs in.
  const loadUserData = useCallback(async (u) => {
    try {
      const [saved, appts] = await Promise.all([
        get(`/saved-stylists?user_id=${u.id}`),
        get(`/appointments?user_id=${u.id}`),
      ]);
      setSavedStylistIds(saved.stylistIds || []);
      setAppointments(appts.appointments || []);
    } catch (e) { setApiError(e.message); }
  }, []);

  const loginAs = async (r) => {
    setDeleted(false);
    if (r === 'guest') { setRole('guest'); setUser(null); return; }
    try {
      const { user: u } = await post('/users/login', { email: DEMO_EMAILS[r], password: 'demo-password', role: r });
      setUser(u); setRole(r); setApiError(null);
      loadUserData(u);
    } catch (e) { setApiError(e.message); }
  };

  const login = async ({ email, role: want }) => {
    const { user: u } = await post('/users/login', { email, role: want });
    setUser(u); setRole(u.role); setDeleted(false); setApiError(null);
    loadUserData(u);
    return u;
  };

  // US-15 — email + one-time-code sign-in (no passwords).
  const requestCode = ({ email, role }) =>
    post('/auth/request-code', { email, role });

  const verifyCode = async ({ email, code }) => {
    const { user: u, isNew } = await post('/auth/verify-code', { email, code });
    setUser(u); setRole(u.role); setDeleted(false); setApiError(null);
    loadUserData(u);
    return { user: u, isNew };
  };

  const logout = () => { setRole('guest'); setUser(null); setSavedStylistIds([]); setAppointments([]); setMyReviews([]); };

  const toggleSave = async (stylistId) => {
    const saved = savedStylistIds.includes(stylistId);
    setSavedStylistIds((s) => (saved ? s.filter((x) => x !== stylistId) : [...s, stylistId]));
    if (!user) return;
    try {
      if (saved) await del(`/saved-stylists?user_id=${user.id}&stylist_profile_id=${stylistId}`);
      else await post('/saved-stylists', { user_id: user.id, stylist_profile_id: stylistId });
    } catch (e) { setApiError(e.message); }
  };

  const saveQuiz = async (derived) => {
    const ids = quizToIds(derived, reference);
    const next = { derived, ids };
    if (user && ids?.hairTypeId) {
      try {
        const { quizResult } = await post('/quiz-results', {
          user_id: user.id,
          answers: derived.answers,
          hair_type_id: ids.hairTypeId,
          heat_styling_frequency: ids.heatFreq,
          breakage_level: derived.breakageLevel || undefined,      // Level 3 US-01
          conditioner_use: derived.conditionerUse || undefined,
          hair_issue_ids: ids.issueIds,
          specialization_ids: ids.specIds,
        });
        next.quizResultId = quizResult.id;
      } catch (e) { setApiError(e.message); }
    }
    setQuiz(next);
  };

  const addAppointment = async ({ stylistId, serviceId, date, time }) => {
    const { appointment } = await post('/appointments', {
      user_id: user.id,
      stylist_profile_id: stylistId,
      service_id: serviceId || undefined,
      scheduled_at: `${date}T${time}:00`,
    });
    setAppointments((a) => [appointment, ...a]);
  };

  const toggleReminder = async (id) => {
    const cur = appointments.find((a) => a.id === id);
    setAppointments((a) => a.map((x) => (x.id === id ? { ...x, reminder: !x.reminder } : x)));
    try { await patch(`/appointments/${id}`, { reminder: !cur?.reminder }); } catch (e) { setApiError(e.message); }
  };

  const markInCalendar = async (id) => {
    setAppointments((a) => a.map((x) => (x.id === id ? { ...x, inCalendar: true } : x)));
    try { await patch(`/appointments/${id}`, { inCalendar: true }); } catch (e) { setApiError(e.message); }
  };

  const addReview = async ({ stylistId, rating, comment, photos, appointmentId }) => {
    const { review } = await post('/reviews', {
      stylist_profile_id: stylistId,
      star_rating: rating,
      comment,
      user_id: user?.id,
      appointment_id: appointmentId || undefined,
      photo_urls: photos?.length ? photos : undefined,
    });
    setMyReviews((r) => [{
      ...review, author: user?.displayName || 'You', anonymous: false,
      stylistId, photos: photos || [],
    }, ...r]);
  };

  const updateAccount = async (fields) => {
    const { user: u } = await patch(`/users/${user.id}`, {
      display_name: fields.displayName, email: fields.email, zip_code: fields.zip,
      phone_number: fields.phone,
    });
    setUser(u);
  };

  const deleteAccount = async () => {
    if (user) { try { await del(`/users/${user.id}`); } catch (e) { setApiError(e.message); } }
    setDeleted(true); logout();
  };

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify({ role, user, quiz }));
  }, [role, user, quiz]);

  const value = useMemo(() => ({
    role, user, loggedIn: role !== 'guest', deleted, reference, apiError,
    savedStylistIds, quiz, appointments, myReviews,
    loginAs, login, requestCode, verifyCode, logout, toggleSave, saveQuiz, addAppointment,
    toggleReminder, markInCalendar, addReview, updateAccount, deleteAccount,
  }), [role, user, deleted, reference, apiError, savedStylistIds, quiz, appointments, myReviews]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
