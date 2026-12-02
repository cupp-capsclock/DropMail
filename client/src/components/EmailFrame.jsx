import { useMemo, useRef, useState } from "react";
import DOMPurify from "dompurify";

let ready = false;
function setup() {
  if (ready) return;
  ready = true;
  DOMPurify.addHook("afterSanitizeAttributes", (n) => {
    if (n.tagName === "A") { n.setAttribute("target", "_blank"); n.setAttribute("rel", "noopener noreferrer nofollow"); }
  });
}

const CSP = "default-src 'none'; img-src https: data:; style-src 'unsafe-inline'; font-src https: data:";
const BASE_CSS = "body{margin:0;padding:16px;font:15px/1.6 system-ui,sans-serif;color:#111;background:#fff;overflow-wrap:anywhere}img{max-width:100%;height:auto}table{max-width:100%}a{color:#111}";

/* Lapis keamanan: (1) DOMPurify membuang script/handler/form, (2) CSP melarang script,
 * (3) iframe sandbox tanpa allow-scripts. allow-same-origin hanya dipakai agar tinggi
 * iframe bisa diukur; karena tidak ada script yang bisa jalan, aman. */
export default function EmailFrame({ html }) {
  const ref = useRef(null);
  const [height, setHeight] = useState(240);

  const doc = useMemo(() => {
    setup();
    const clean = DOMPurify.sanitize(html, {
      FORBID_TAGS: ["script", "iframe", "object", "embed", "form", "base", "meta", "link"],
      FORBID_ATTR: ["srcset"],
      ALLOW_DATA_ATTR: false,
    });
    return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${CSP}"><base target="_blank"><style>${BASE_CSS}</style></head><body>${clean}</body></html>`;
  }, [html]);

  function fit() {
    try {
      const d = ref.current.contentDocument;
      setHeight(Math.max(160, d.documentElement.scrollHeight));
      d.querySelectorAll("img").forEach((i) => i.addEventListener("load", fit, { once: true }));
    } catch { /* abaikan */ }
  }

  return (
    <iframe ref={ref} className="mail-frame" title="Isi email" srcDoc={doc} style={{ height }} onLoad={fit}
      sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox" referrerPolicy="no-referrer" />
  );
}
