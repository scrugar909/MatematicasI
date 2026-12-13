/* Árbol de accesos por meses y semanas (numeración ISO: semanas de lunes a domingo), con totales en cada nivel.
   arbolAccesos(listaDeMilisegundos) → HTML con <details> anidados. El mes y la semana actuales salen abiertos. */
(function () {
  const MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const DIA = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const f2 = (n) => (n < 10 ? '0' : '') + n;
  function semanaISO(d) {   // devuelve [año ISO, nº de semana, lunes de esa semana]
    const t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dw = (t.getDay() + 6) % 7;                 // 0 = lunes
    const lunes = new Date(t); lunes.setDate(t.getDate() - dw);
    const jueves = new Date(lunes); jueves.setDate(lunes.getDate() + 3);
    const ene4 = new Date(jueves.getFullYear(), 0, 4);
    const lunes1 = new Date(ene4); lunes1.setDate(ene4.getDate() - ((ene4.getDay() + 6) % 7));
    return [jueves.getFullYear(), 1 + Math.round((lunes - lunes1) / 6048e5), lunes];
  }
  const plural = (n) => n + (n === 1 ? ' acceso' : ' accesos');
  window.arbolAccesos = function (lista) {
    const ms = (lista || []).filter(Boolean).sort((a, b) => b - a);
    if (!ms.length) return '<p class="arb-vacio">Todavía no hay accesos.</p>';
    const hoy = new Date(), [ah, sh] = semanaISO(hoy), mh = hoy.getFullYear() * 12 + hoy.getMonth();
    const meses = [];   // [{clave, nombre, semanas:[{clave, n, lunes, dias:[{fecha, horas[]}]}]}]
    ms.forEach((v) => {
      const d = new Date(v), km = d.getFullYear() * 12 + d.getMonth(), [a, s, lunes] = semanaISO(d), ks = a * 100 + s, kd = d.toDateString();
      let m = meses[meses.length - 1];
      if (!m || m.clave !== km) { m = { clave: km, nombre: MES[d.getMonth()] + ' ' + d.getFullYear(), semanas: [], total: 0 }; meses.push(m); }
      let se = m.semanas[m.semanas.length - 1];
      if (!se || se.clave !== ks) { se = { clave: ks, n: s, lunes: lunes, dias: [], total: 0, actual: a === ah && s === sh }; m.semanas.push(se); }
      let di = se.dias[se.dias.length - 1];
      if (!di || di.clave !== kd) { di = { clave: kd, d: d, horas: [] }; se.dias.push(di); }
      di.horas.push(f2(d.getHours()) + ':' + f2(d.getMinutes()));
      m.total++; se.total++;
    });
    return '<div class="arbol">' + meses.map((m) => {
      return '<details class="arb-mes"' + (m.clave === mh ? ' open' : '') + '><summary><span>' + m.nombre.charAt(0).toUpperCase() + m.nombre.slice(1) + '</span><b>' + plural(m.total) + '</b></summary>' +
        m.semanas.map((se) => {
          const dom = new Date(se.lunes); dom.setDate(se.lunes.getDate() + 6);
          const rango = se.lunes.getDate() + (se.lunes.getMonth() !== dom.getMonth() ? ' ' + MES[se.lunes.getMonth()].slice(0, 3) : '') + '–' + dom.getDate() + ' ' + MES[dom.getMonth()].slice(0, 3);
          return '<details class="arb-sem"' + (se.actual ? ' open' : '') + '><summary><span>Semana ' + se.n + ' <small>(' + rango + ')</small></span><b>' + plural(se.total) + '</b></summary><ul>' +
            se.dias.map((di) => '<li><span>' + DIA[di.d.getDay()] + ' ' + f2(di.d.getDate()) + '/' + f2(di.d.getMonth() + 1) + '</span> · ' + di.horas.join(', ') + '</li>').join('') + '</ul></details>';
        }).join('') + '</details>';
    }).join('') + '</div>';
  };
  window.ARBOL_CSS = '.arbol details{border-radius:10px}.arbol summary{display:flex;justify-content:space-between;gap:10px;align-items:center;cursor:pointer;min-height:40px;padding:4px 8px}' +
    '.arbol summary b{font-size:14px;white-space:nowrap}.arb-mes{border:1.5px solid #d4dceb;background:#fff;margin-bottom:8px}.arb-mes>summary{font-weight:700}' +
    '.arb-sem{margin:0 8px 6px;background:#f5f7fb}.arb-sem summary{font-size:15px}.arb-sem summary small{color:#53607a}.arb-sem summary b{font-weight:600;color:#53607a}' +
    '.arbol ul{margin:0;padding:2px 12px 8px 30px;font-size:14px;color:#53607a}.arbol li{margin:2px 0}.arbol li span{color:#14213d;text-transform:capitalize}.arb-vacio{color:#53607a}';
})();
