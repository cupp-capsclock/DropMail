import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api } from "../services/api.js";

const Ctx = createContext(null);
const SESSION_KEY = "dropmail.session";
const READ_KEY = "dropmail.read";
const POLL_MS = 12000; // sama dengan interval auto-refresh situs sumber

const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* abaikan */ } };

export function InboxProvider({ children }) {
  const [session, setSession] = useState(() => load(SESSION_KEY, null));
  const [inbox, setInbox] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(!!load(SESSION_KEY, null));
  const [refreshing, setRefreshing] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);
  const [online, setOnline] = useState(true);
  const [readIds, setReadIds] = useState(() => new Set(load(READ_KEY, [])));
  const busy = useRef(false);
  const sessionRef = useRef(session);
  sessionRef.current = session;

  const clearSession = useCallback(() => {
    try { localStorage.removeItem(SESSION_KEY); } catch { /* abaikan */ }
    setSession(null); setInbox(null); setMessages([]); setOnline(true);
  }, []);

  const refresh = useCallback(async ({ manual = false } = {}) => {
    const s = sessionRef.current;
    if (!s || busy.current) return;
    busy.current = true;
    if (manual) setRefreshing(true);
    try {
      const d = await api.getInbox(s.key);
      if (sessionRef.current?.key !== s.key) return;
      setInbox(d.inbox); setMessages(d.messages); setError(null); setOnline(true);
    } catch (e) {
      if (e.status === 401 || e.status === 404) { clearSession(); setError(e.message); }
      else { setOnline(false); setError(e.message); }
    } finally {
      busy.current = false; setRefreshing(false); setLoading(false);
    }
  }, [clearSession]);

  // Muat saat sesi berubah + polling otomatis (berhenti saat tab tersembunyi)
  useEffect(() => {
    if (!session) { setLoading(false); return; }
    refresh();
    const t = setInterval(() => { if (!document.hidden) refresh(); }, POLL_MS);
    const onVisible = () => { if (!document.hidden) refresh(); };
    const onNet = () => refresh();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onNet);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onNet);
    };
  }, [session?.key, refresh]);

  const generate = useCallback(async (name) => {
    setCreating(true); setError(null);
    try {
      const old = sessionRef.current;
      const d = await api.create(name);
      const next = { key: d.session, address: d.inbox.address, domain: d.inbox.domain, expiresAt: d.inbox.expiresAt };
      save(SESSION_KEY, next);
      setSession(next); setInbox(d.inbox); setMessages([]); setOnline(true);
      if (old) api.remove(old.key).catch(() => {}); // bersihkan alamat lama (best-effort)
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setCreating(false);
    }
  }, []);

  const destroy = useCallback(async () => {
    const s = sessionRef.current;
    if (!s) return;
    try { await api.remove(s.key); } catch (e) { if (e.status !== 404 && e.status !== 401) { setError(e.message); return; } }
    clearSession(); setError(null);
  }, [clearSession]);

  const markRead = useCallback((id) => {
    setReadIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev).add(id);
      save(READ_KEY, Array.from(next).slice(-500));
      return next;
    });
  }, []);

  const unread = useMemo(() => messages.filter((m) => !readIds.has(m.id)).length, [messages, readIds]);

  const value = { session, inbox, messages, loading, refreshing, creating, error, online, readIds, unread, generate, refresh, destroy, markRead };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useInbox = () => useContext(Ctx);
