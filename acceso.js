/* ===== CONTROL DE ACCESO · Web de Matemáticas I (IES Fuente de la Peña) =====
   Se carga en el <head> de TODAS las páginas:  <script src="acceso.js"></script>  (con ../ o ../../ según la carpeta).
   Funcionamiento (versión 2: SIN «Iniciar sesión con Google», que la Junta bloquea al alumnado):
   1) Si en esta pestaña ya hay sesión, muestra la página y una barra "Hola, … · Salir".
   2) Si no, oculta la página y muestra el botón "Entrar con mi cuenta educaand".
   3) El botón lleva a la implantación «Acceso alumnado» del Apps Script (solo g.educaand.es): Google ya sabe
      quién es, el script comprueba que el correo está en Alumnado, anota el acceso en Registro y devuelve
      al alumno a esta misma página con sus datos en la dirección (#acc=…), que aquí se leen y se borran.
   4) La sesión dura mientras la pestaña esté abierta (sessionStorage) y como máximo HORAS_SESION (1 hora).
   5) Repasos: cada respuesta (primer intento) llama a MatesI.anota(bien); se envían los TOTALES de la sesión
      (aciertos y errores) con el código de sesión que dio el script al entrar, y el script los escribe en su fila del Registro.
   Nota: es un control y registro de accesos; el contenido sigue siendo público en el repositorio. */
(function () {
  'use strict';
  /* [A-1] CONFIGURACIÓN */
  const URL_ACCESO = 'https://script.google.com/a/macros/g.educaand.es/s/AKfycbzHy_LZtbOwMGn0meq-HaEdYEixKeu-PBRG228kzWk0aDJ43lvMg7Iidv30Jt9GbVKO/exec';   // implantación «Acceso alumnado» (Quién tiene acceso: cualquier usuario de g.educaand.es)
  const URL_SCRIPT = 'https://script.google.com/macros/s/AKfycbzHy_LZtbOwMGn0meq-HaEdYEixKeu-PBRG228kzWk0aDJ43lvMg7Iidv30Jt9GbVKO/exec';
  const EMAIL = 'scrugar909@g.educaand.es';
  const CLAVE = 'mates1_sesion';
  const HORAS_SESION = 1;

  /* [A-2] Ocultar la página desde el primer momento (antes de que se pinte) */
  const root = document.documentElement;
  const css = document.createElement('style');
  css.textContent =
    'html.acc-bloq body>*:not(#acc):not(#cab){display:none!important}' +
    '#acc{max-width:460px;margin:10vh auto 0;padding:28px 26px;background:var(--card,#fff);border:1.5px solid var(--line,#d4dceb);border-radius:16px;box-shadow:0 18px 40px -24px rgba(20,33,61,.55);text-align:center;font:17px/1.55 "Atkinson Hyperlegible",system-ui,sans-serif;color:var(--ink,#14213d)}' +
    '#acc h2{font:700 24px/1.15 "Space Grotesk",system-ui,sans-serif;margin:0 0 8px}' +
    '#acc p{margin:0 0 14px;color:var(--soft,#53607a)}#acc .gbtn{display:flex;justify-content:center;min-height:44px;margin:6px 0 4px}' +
    '#acc .acc-entrar{display:inline-block;padding:13px 24px;border-radius:12px;background:var(--blue,#1f4fd1);color:#fff;font-weight:700;text-decoration:none}#acc .acc-nota{font-size:14px}' +
    '#acc .err{color:var(--red,#d1242f)}#acc button{font:inherit;padding:8px 16px;border-radius:10px;border:1.5px solid var(--blue,#1f4fd1);background:transparent;color:var(--blue,#1f4fd1);cursor:pointer}' +
    '#acc-barra{display:flex;justify-content:flex-end;align-items:center;gap:10px;max-width:760px;margin:0 auto;padding:8px max(4vw,14px) 0;font:15px "Atkinson Hyperlegible",system-ui,sans-serif;color:var(--soft,#53607a)}' +
    '#acc-barra button{font:inherit;padding:2px 10px;border-radius:8px;border:1px solid var(--line,#d4dceb);background:var(--card,#fff);color:inherit;cursor:pointer}';
  document.head.appendChild(css);

  function leerSesion() {
    try {
      const s = JSON.parse(sessionStorage.getItem(CLAVE) || 'null');
      if (s && s.email && s.hasta > Date.now()) return s;
    } catch (e) {}
    return null;
  }
  let SESION = leerSesion();
  if (!SESION) root.classList.add('acc-bloq');

  const $ = (sel) => document.querySelector(sel);
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* [A-3] Pantallas: login | espera | denegado */
  function pantalla(tipo, titulo, msg) {
    let caja = $('#acc');
    if (!caja) { caja = document.createElement('section'); caja.id = 'acc'; const c = $('#cab'); if (c) c.after(caja); else document.body.prepend(caja); }
    if (tipo === 'login') {
      caja.innerHTML = '<h2>Matemáticas I</h2><p>Acceso para el alumnado del IES Fuente de la Peña.<br>Entra con tu cuenta <b>g.educaand.es</b>.</p>' +
        '<p><a class="acc-entrar" href="' + esc(URL_ACCESO + '?volver=' + encodeURIComponent(location.href.split('#')[0])) + '">Entrar con mi cuenta educaand</a></p>' +
        '<p class="acc-nota">Si te sale un error de Google, abre la web en una ventana de incógnito o en un navegador con solo tu cuenta educaand.</p>';
    } else if (tipo === 'espera') {
      caja.innerHTML = '<h2>Comprobando tu acceso…</h2><p>Puede tardar unos segundos.</p>';
    } else {
      caja.innerHTML = '<h2>' + esc(titulo) + '</h2><p>' + esc(msg) + '</p><button type="button" id="acc-otra">Probar con otra cuenta</button>';
      $('#acc-otra').onclick = () => pantalla('login');
    }
  }

  /* [A-4] Barra superior con saludo y botón Salir (cuando ya hay sesión) */
  function barra() {
    const html = '<span>Hola, ' + esc(SESION.nombre || SESION.email) + (SESION.grupo ? '<span class="grp"> · ' + esc(SESION.grupo) + '</span>' : '') + '</span><button type="button">Salir</button>';
    const u = $('#cab-usr');   // si la página tiene cabecera, el saludo va en ella
    if (u) { u.innerHTML = html; u.querySelector('button').onclick = salir; return; }
    if ($('#acc-barra')) return;
    const b = document.createElement('div');
    b.id = 'acc-barra';
    b.innerHTML = html;
    b.querySelector('button').onclick = salir;
    document.body.prepend(b);
  }

  function salir() {
    try { sessionStorage.removeItem(CLAVE); } catch (e) {}
    SESION = null;
    const b = $('#acc-barra'); if (b) b.remove();
    const u = $('#cab-usr'); if (u) u.innerHTML = '';
    root.classList.add('acc-bloq');
    pantalla('login');
  }

  /* [A-5] Vuelta desde el script: los datos llegan en la dirección (#acc=…) */
  function leerVuelta() {
    const m = /[#&]acc=([A-Za-z0-9_\-=]+)/.exec(location.hash);
    if (!m) return null;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    try {
      const b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
      const res = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
      if (!res.t || Date.now() - res.t > 10 * 60e3) return { ok: false, paso: 'caducado' };
      return res;
    } catch (e) { return { ok: false, paso: 'script' }; }
  }
  function alVolver(res) {
    if (res.paso === 'caducado') return pantalla('login');
    if (res.paso === 'cuenta') return pantalla('denegado', 'No se ha podido entrar', 'Google no ha dado tu cuenta. Abre la web en una ventana de incógnito, entra solo con tu cuenta g.educaand.es y vuelve a intentarlo.');
    if (!res.ok) {
      if (res.paso === 'alumnado') return pantalla('denegado', 'Cuenta no autorizada', 'Tu cuenta (' + res.email + ') no figura en la lista del alumnado de Matemáticas I. Si crees que es un error, díselo a tu profesor o escribe a ' + EMAIL + '.');
      if (res.paso === 'token') return pantalla('denegado', 'No se ha podido entrar', /no es de/.test(res.motivo || '') ? 'Para entrar debes usar tu cuenta de g.educaand.es.' : 'No se ha podido verificar tu cuenta. Inténtalo de nuevo con tu cuenta g.educaand.es.');
      return pantalla('denegado', 'No se ha podido entrar', 'Se ha producido un error. Inténtalo de nuevo más tarde o escribe a ' + EMAIL + '.');
    }
    SESION = { email: String(res.email || '').toLowerCase(), nombre: res.nombre || '', grupo: res.grupo || '', sesion: res.sesion || '', a: 0, e: 0, hasta: Date.now() + HORAS_SESION * 3600e3 };
    try { sessionStorage.setItem(CLAVE, JSON.stringify(SESION)); } catch (e) {}
    const caja = $('#acc'); if (caja) caja.remove();
    root.classList.remove('acc-bloq');
    barra();
  }
  const VUELTA = leerVuelta();

  /* [A-8] Registro de respuestas de los repasos: MatesI.anota(true|false)
     Se envían los totales (no "+1"): si un envío se pierde, el siguiente lo corrige,
     y el script descarta los que lleguen desordenados (con menos respuestas que las ya anotadas). */
  let pendiente = false;
  function datos() { return JSON.stringify({ accion: 'respuesta', sesion: SESION.sesion, aciertos: SESION.a, errores: SESION.e }); }
  function enviar() {
    pendiente = true;
    fetch(URL_SCRIPT, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: datos() })
      .then((r) => r.text()).then((t) => { try { if (JSON.parse(t).ok) pendiente = false; } catch (e) {} })
      .catch(() => {});
  }
  window.MatesI = {
    anota(bien) {
      if (!SESION || !SESION.sesion) return;   // sin sesión registrada no se anota nada
      if (bien) SESION.a++; else SESION.e++;
      try { sessionStorage.setItem(CLAVE, JSON.stringify(SESION)); } catch (e) {}
      enviar();
    }
  };
  // Si el último envío no se confirmó, se reintenta al salir de la página
  window.addEventListener('pagehide', () => {
    if (pendiente && SESION && SESION.sesion && navigator.sendBeacon) navigator.sendBeacon(URL_SCRIPT, new Blob([datos()], { type: 'text/plain;charset=utf-8' }));
  });

  /* [A-7] Arranque */
  document.addEventListener('DOMContentLoaded', () => {
    if (VUELTA) alVolver(VUELTA);
    else if (SESION) barra();
    else pantalla('login');
  });
})();
