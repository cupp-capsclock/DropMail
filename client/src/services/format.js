const dtf = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });

export const formatDateTime = (iso) => (iso ? dtf.format(new Date(iso)) : "—");

export function formatRelative(iso) {
  if (!iso) return "";
  const s = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "baru saja";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} mnt lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  const d = Math.floor(h / 24);
  return d < 7 ? `${d} hari lalu` : dtf.format(new Date(iso));
}

export function formatRemaining(iso) {
  if (!iso) return "Tidak dibatasi";
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return "Kedaluwarsa";
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  if (d) return `${d} hari ${h} jam`;
  if (h) return `${h} jam ${m} mnt`;
  return `${Math.max(m, 1)} menit`;
}
