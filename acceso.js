/* ===== CONTROL DE ACCESO · Web de Matemáticas I (IES Fuente de la Peña) =====
   Se carga en el <head> de TODAS las páginas:  <script src="acceso.js"></script>  (con ../ o ../../ según la carpeta).
   Funcionamiento (versión 4):
   1) Si en esta pestaña ya hay sesión, muestra la página y una barra "Hola, … · Salir".
   2) Si no, oculta la página y muestra «Entrar con mi cuenta educaand»: lleva a la implantación «Acceso alumnado»
      del Apps Script (solo g.educaand.es). Google pide correo y contraseña si hace falta; el script lee el correo
      verificado, comprueba Alumnado, anota el acceso y devuelve al alumno aquí con sus datos (#acc=…).
      (No se usa «Iniciar sesión con Google» como aplicación externa: la Junta la bloquea al alumnado.)
   4) La sesión dura mientras la pestaña esté abierta (sessionStorage) y como máximo HORAS_SESION (1 hora).
   5) Repasos: cada respuesta (primer intento) llama a MatesI.anota(bien); se envían los TOTALES de la sesión
      (aciertos y errores) con el código de sesión que dio el script al entrar, y el script los escribe en su fila del Registro.
   Nota: es un control y registro de accesos; el contenido sigue siendo público en el repositorio. */
(function () {
  'use strict';
  /* [A-1] CONFIGURACIÓN */
  /* Dirección de la implantación «Acceso alumnado» (Cualquier usuario con una cuenta de Google).
     Ruta /a/macros/g.educaand.es/: con educaand, Google usa esa sesión aunque haya otras cuentas abiertas
     (Gmail personal por defecto); con una cuenta de Gmail autorizada también funciona (probado 13/12/2026). */
  const URL_ACCESO = 'https://script.google.com/a/macros/g.educaand.es/s/AKfycbz9JLaW987Boq8ljx3N6lwtqci1qCvH5rqXUaa9SCTBxFGqRZj7eJSNAM5KIWKaBZY/exec';
  const URL_SCRIPT = 'https://script.google.com/macros/s/AKfycbyxNDhpEY6hywjTMVfssjZwNndqzP5QV7XvXXj9btRvYWYHKQg4fJMjuKLI-JkFpy6d/exec';   // implantación «Respuestas» (Quién tiene acceso: Cualquier usuario)
  const EMAIL = 'scrugar909@g.educaand.es';
  const WEB = 'https://scrugar909.github.io/MatematicasI/';
  const CLIENT_ID = '594201281818-avdkom32fm6lfp4epodtd3u0mrtnajm2.apps.googleusercontent.com';   // ID de cliente del PRA: solo para cuentas EXTERNAS (Gmail)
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
    '#acc .acc-google{display:block;padding:14px 20px;border-radius:12px;background:var(--blue,#1f4fd1);color:#fff;font-weight:700;text-decoration:none}#acc .acc-nota{font-size:14px}' +
    '#acc .acc-aviso{text-align:left;margin:14px 0 0;padding:8px 12px;border-radius:12px;background:#fff8e1;border:1.5px solid #e9c46a;color:#3d2c00;font-size:14px}' +
    '#acc .acc-aviso summary{display:flex;align-items:center;gap:8px;cursor:pointer;min-height:36px;list-style:none}#acc .acc-aviso summary::-webkit-details-marker{display:none}' +
    '#acc .acc-aviso b{color:#3d2c00}#acc .acc-aviso p{color:#3d2c00;margin:6px 0 0;font-size:14px}' +
    '#acc .acc-incog{flex:none;width:24px;height:24px;color:#3d2c00}' +
    '#acc #acc-copiar{margin:10px 0 4px;width:100%;min-height:44px;border-color:#b07f00;color:#3d2c00;background:#fff}' +
    '#acc .acc-ext{text-align:left;margin:10px 0 0;font-size:14px;color:var(--soft,#53607a)}#acc .acc-ext summary{cursor:pointer;min-height:36px;padding:6px 0}#acc .acc-ext b{color:var(--blue,#1f4fd1)}' +
    '#acc .acc-ext p{font-size:14px;margin:6px 0}#acc .gbtn{display:flex;justify-content:center;min-height:44px;margin:6px 0 4px}#acc .err{color:#b42318;font-size:14px}' +
    '#acc details:not(.acc-aviso):not(.acc-ext){margin-top:6px;text-align:left;border-top:1px dashed var(--line,#d4dceb);padding-top:10px}#acc summary{cursor:pointer;color:var(--soft,#53607a);font-size:15px;min-height:32px}#acc details form{margin-top:10px}' +
    '#acc button.acc-entrar{background:var(--card,#fff)!important;color:var(--blue,#1f4fd1)!important;border:1.5px solid var(--blue,#1f4fd1)!important}' +
    '#acc form{display:grid;gap:10px;text-align:left}#acc .acc-lbl{font-weight:700;font-size:15px}' +
    '#acc .acc-campo{display:flex;align-items:center;border:1.5px solid var(--line,#d4dceb);border-radius:10px;background:var(--bg,#fff);overflow:hidden}#acc .acc-campo:focus-within{outline:3px solid var(--blue,#1f4fd1);outline-offset:1px}' +
    '#acc input{flex:1;min-width:0;font:inherit;font-size:16px;padding:12px 4px 12px 14px;border:0;background:transparent;color:inherit;outline:none}#acc .acc-campo span{padding-right:14px;color:var(--soft,#53607a);white-space:nowrap}' +
    '#acc button.acc-entrar{min-height:48px;border:0;background:var(--blue,#1f4fd1);color:#fff;font-weight:700}' +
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

  /* [A-2b] Enlace del botón: pasa SIEMPRE por el selector de cuentas de Google, para que el alumno elija
     su cuenta de educaand (en el móvil suele tener abierta por defecto la personal). Probado el 13/12/2026.
     Con ?selector=0 en la dirección se entra directamente, sin selector (por si algún día diera problemas). */
  const SELECTOR = !/[?&]selector=0\b/.test(location.search);
  function enlaceEntrar() {
    // Tras entrar se vuelve SIEMPRE a la portada (menú principal), sea cual sea la página de partida
    const destino = URL_ACCESO + '?volver=' + encodeURIComponent(WEB);
    return SELECTOR ? 'https://accounts.google.com/AccountChooser?continue=' + encodeURIComponent(destino) : destino;
  }

  /* [A-3] Pantallas: login | espera | denegado */
  function pantalla(tipo, titulo, msg) {
    let caja = $('#acc');
    if (!caja) { caja = document.createElement('section'); caja.id = 'acc'; const c = $('#cab'); if (c) c.after(caja); else document.body.prepend(caja); }
    if (tipo === 'login') {
      caja.innerHTML = '<h2>Matemáticas I</h2><p>Acceso para el alumnado del IES Fuente de la Peña.<br>Entra con tu cuenta <b>g.educaand.es</b>.</p>' +
        '<p><a class="acc-google" href="' + esc(enlaceEntrar()) + '">Entrar con mi cuenta educaand</a></p>' +
        (SELECTOR ? '<p class="acc-nota">Google te pedirá que <b>elijas la cuenta</b>: escoge la de <b>@g.educaand.es</b> (y, si hace falta, escribe tu contraseña).</p>' : '') +
        '<p class="acc-nota" id="acc-espera" hidden>Abriendo Google…</p>' +
        '<details class="acc-aviso"><summary><svg class="acc-incog" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 27h36l-4-15c-1-3-4-4-7-3l-7 3-7-3c-3-1-6 0-7 3z" fill="currentColor"/><rect x="6" y="27" width="52" height="5" rx="2.5" fill="currentColor"/><circle cx="21" cy="45" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="43" cy="45" r="8" fill="none" stroke="currentColor" stroke-width="4"/><path d="M29 44c2-2 4-2 6 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg><span>¿Problemas para entrar? Usa una <b>pestaña de incógnito</b></span></summary>' +
        '<p>Si Google no te deja elegir tu cuenta de educaand, abre la web en una pestaña de incógnito y entra desde allí.</p>' +
        '<p class="acc-como"><b>Chrome:</b> ⋮ › Nueva pestaña de incógnito<br><b>Safari:</b> pestañas › Privada</p>' +
        '<button type="button" id="acc-copiar">Copiar el enlace de la web</button></details>';
      const cp = $('#acc-copiar');
      if (cp) cp.onclick = async () => { try { await navigator.clipboard.writeText(location.href.split('#')[0]); cp.textContent = 'Enlace copiado: pégalo en la pestaña de incógnito'; } catch (e) { cp.textContent = location.href.split('#')[0]; } };
      const g = caja.querySelector('.acc-google');
      if (g) g.addEventListener('click', () => { const e = $('#acc-espera'); if (e) e.hidden = false; g.style.opacity = '.6'; });
    } else if (tipo === 'externa') {
      caja.innerHTML = '<h2>Confirma tu cuenta</h2><p>Has elegido una cuenta que no es de educaand. Pulsa el botón y elige <b>la misma cuenta</b> para confirmarla.</p>' +
        '<div class="gbtn" id="acc-gbtn"></div><p class="err" id="acc-err" hidden></p>' +
        '<p class="acc-nota">Solo pueden entrar las cuentas que el profesor haya añadido a la lista. ¿Te has equivocado de cuenta? <a href="' + esc(location.href.split('#')[0]) + '">Volver a empezar</a></p>';
      cargarGoogle(); iniciarGoogle(0);
    } else if (tipo === 'espera') {
      caja.innerHTML = '<h2>Comprobando tu acceso…</h2><p>Puede tardar unos segundos.</p>';
    } else {
      caja.innerHTML = '<h2>' + esc(titulo) + '</h2><p>' + esc(msg) + '</p><button type="button" id="acc-otra">Volver a intentarlo</button>';
      $('#acc-otra').onclick = () => pantalla('login');
    }
  }

  /* [A-4] Barra superior con saludo y botón Salir (cuando ya hay sesión) */
  function barra() {
    // Profesorado (Grupo «Profesor» en Alumnado): enlace al panel de control (el script vuelve a comprobar la cuenta)
    const esProfe = /^profesor/i.test(String(SESION.grupo || '').trim());
    const panel = esProfe ? '<a class="acc-panel" href="' + esc(URL_ACCESO + '?panel=1') + '" target="_blank" rel="noopener">📊<span> Panel</span></a>' : '';
    // Todos: enlace a «Mi progreso» (medallas, tests y accesos), salvo en esa misma página
    const enMiProgreso = /\/mi-progreso\/(index\.html)?$/.test(location.pathname);
    const prog = enMiProgreso ? '' : '<a class="acc-prog" href="' + esc(WEB + 'mi-progreso/') + '" title="Mi progreso">🏅<span> Mi progreso</span></a>';
    // 🏠 Vuelta a la portada (los temas), en todas las páginas menos la propia portada
    const casa = '<a class="acc-home" href="' + esc(WEB) + '" title="Temas (inicio)" aria-label="Temas (inicio)">🏠</a>';
    const html = '<span>Hola, ' + esc(SESION.nombre || SESION.email) + (SESION.grupo ? '<span class="grp"> · ' + esc(SESION.grupo) + '</span>' : '') + '</span><span class="acc-bot">' + casa + prog + panel + '<button type="button">Salir</button></span>';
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

  /* [A-5a] Vuelta desde el script con la cuenta de Google: datos en la dirección (#acc=…) */
  function leerVuelta() {
    const m = /[#&]acc=([A-Za-z0-9_\-=]+)/.exec(location.hash);
    if (!m) return null;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    try {
      const b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
      const res = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
      if (!res.t || Math.abs(Date.now() - res.t) > 30 * 60e3) return { ok: false, paso: 'caducado' };   // margen amplio por si el reloj del móvil va desfasado
      return res;
    } catch (e) { return { ok: false, paso: 'lectura' }; }
  }

  /* [A-5] Resultado de la entrada */
  function resultado(res) {
    if (res.paso === 'caducado') return pantalla('denegado', 'Vuelve a entrar', 'El enlace de entrada ha caducado (o la hora del móvil no es correcta). Pulsa el botón y entra otra vez.');
    if (res.paso === 'lectura') return pantalla('denegado', 'No se ha podido entrar', 'No se han podido leer los datos de entrada. Vuelve a intentarlo; si se repite, abre la web en Chrome (no dentro de otra aplicación).');
    if (res.paso === 'cuenta') return pantalla('externa');   // cuenta de fuera de educaand: se confirma con «Iniciar sesión con Google»
    if (!res.ok) {
      if (res.paso === 'alumnado') return pantalla('denegado', 'Cuenta no autorizada', 'Tu cuenta (' + res.email + ') no figura en la lista del alumnado de Matemáticas I. Si crees que es un error, díselo a tu profesor o escribe a ' + EMAIL + '.');
      if (res.paso === 'token') return pantalla('denegado', 'No se ha podido entrar', 'No se ha podido verificar tu cuenta de Google (' + (res.motivo || 'error') + '). Inténtalo de nuevo.');
      return pantalla('denegado', 'No se ha podido entrar', 'Se ha producido un error. Inténtalo de nuevo más tarde o escribe a ' + EMAIL + '.');
    }
    SESION = { email: String(res.email || '').toLowerCase(), nombre: res.nombre || '', grupo: res.grupo || '', sesion: res.sesion || '', a: 0, e: 0, hasta: Date.now() + HORAS_SESION * 3600e3 };
    try { sessionStorage.setItem(CLAVE, JSON.stringify(SESION)); } catch (e) {}
    // Recién entrado desde otra página (p. ej. con «Iniciar sesión con Google»): al menú principal
    if (!/\/MatematicasI\/(index\.html)?$/.test(location.pathname)) { location.replace(WEB); return; }
    const caja = $('#acc'); if (caja) caja.remove();
    root.classList.remove('acc-bloq');
    barra();
    document.dispatchEvent(new Event('mates:sesion'));
  }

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
    /* Datos de la sesión (o null) y envío genérico al script (implantación «Respuestas»). */
    sesion() { return SESION && SESION.sesion ? { nombre: SESION.nombre, grupo: SESION.grupo, sesion: SESION.sesion } : null; },
    post(accion, datos) {
      if (!SESION || !SESION.sesion) return Promise.resolve({ ok: false, motivo: 'Sin sesión.' });
      return fetch(URL_SCRIPT, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ accion: accion, sesion: SESION.sesion }, datos)) })
        .then((r) => r.text()).then((t) => JSON.parse(t)).catch(() => ({ ok: false, motivo: 'No se ha podido conectar con el servidor.' }));
    },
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

  /* [A-6] Cuentas EXTERNAS: «Iniciar sesión con Google» (con el ID de cliente del PRA).
     La Junta lo bloquea a las cuentas de alumnado de educaand, pero funciona con Gmail.
     El script verifica el token y solo deja pasar a quien esté en la pestaña Alumnado. */
  function cargarGoogle() {
    if (document.querySelector('script[src*="accounts.google.com/gsi/client"]')) return;
    const sc = document.createElement('script');
    sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.defer = true;
    document.head.appendChild(sc);
  }
  function iniciarGoogle(n) {
    if (window.google && google.accounts && google.accounts.id) {
      google.accounts.id.initialize({ client_id: CLIENT_ID, callback: alToken, auto_select: false });
      google.accounts.id.renderButton($('#acc-gbtn'), { theme: 'outline', size: 'large', text: 'signin_with', locale: 'es' });
      return;
    }
    if (n > 60) {
      const e = $('#acc-err');
      if (e) { e.textContent = 'No se ha podido cargar el inicio de sesión de Google. Comprueba tu conexión y recarga la página.'; e.hidden = false; }
      return;
    }
    setTimeout(() => iniciarGoogle(n + 1), 150);
  }
  async function alToken(resp) {
    pantalla('espera');
    let res;
    try {
      const r = await fetch(URL_SCRIPT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: resp.credential }) });
      res = JSON.parse(await r.text());
    } catch (e) {
      return pantalla('denegado', 'No se ha podido entrar', 'No se ha podido conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.');
    }
    resultado(res);
  }

  /* [A-9] App instalable: registra el service worker (no guarda caché) */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register(WEB + 'sw.js', { scope: WEB }).catch(() => {});
  }

  /* [A-7] Arranque */
  document.addEventListener('DOMContentLoaded', () => {
    const vuelta = leerVuelta();
    if (vuelta) resultado(vuelta);
    else if (SESION) { barra(); setTimeout(() => document.dispatchEvent(new Event('mates:sesion')), 0); }
    else pantalla('login');
  });
})();
