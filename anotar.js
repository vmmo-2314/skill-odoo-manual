// Se evalúa una vez por carga de página; debe seguir siendo una sola expresión, sin ";" final.
// await anotar('Confirmar', 'css:.o_field_widget[name=partner_id]')  dibuja los recuadros 1, 2...
// anotar()  los quita
(window.anotar = async (...objetivos) => {
  const ID = 'manual-anotaciones';
  document.getElementById(ID)?.remove();
  if (!objetivos.length) return 'limpio';

  const limpio = (t) => (t || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const enPantalla = (r) => r.width > 0 && r.height > 0 && r.top >= 0 && r.left >= 0 && r.top < innerHeight && r.left < innerWidth;
  const visible = (el) => el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0;
  // Descarta lo que tapa un modal o un menú abierto.
  const alFrente = (el) => {
    const r = el.getBoundingClientRect();
    const x = (Math.max(r.left, 0) + Math.min(r.right, innerWidth)) / 2;
    const y = (Math.max(r.top, 0) + Math.min(r.bottom, innerHeight)) / 2;
    const arriba = document.elementFromPoint(x, y);
    return !!arriba && (el.contains(arriba) || arriba.contains(el));
  };
  const candidatos = (o) => {
    if (o.startsWith('css:')) return [...document.querySelectorAll(o.slice(4))];
    const texto = limpio(o);
    return [...document.querySelectorAll('button, a, label, input, textarea, th, td, span, div, h1, h2, h3, [role]')]
      .filter((el) => [el.textContent, el.placeholder, el.title, el.ariaLabel].some((t) => limpio(t) === texto))
      // Prefiere el control completo; si no hay, el elemento más interno.
      .sort((a, b) => b.matches('button, a, input, textarea, [role]') - a.matches('button, a, input, textarea, [role]') || a.contains(b) - b.contains(a));
  };
  const buscar = (o) => {
    const vistos = candidatos(o).filter(visible);
    const listo = vistos.find((el) => enPantalla(el.getBoundingClientRect()) && alFrente(el));
    if (!listo) vistos.find((el) => !enPantalla(el.getBoundingClientRect()))?.scrollIntoView({ block: 'center', behavior: 'instant' });
    return listo;
  };
  const cargando = () => [...document.querySelectorAll('.o_loading_indicator, .o_blockUI')].some(visible);

  const limite = Date.now() + 8000;
  let elementos;
  do {
    await new Promise((r) => setTimeout(r, 250));
    elementos = cargando() ? [] : objetivos.map(buscar);
  } while ((!elementos.length || elementos.includes(undefined)) && Date.now() < limite);

  if (!elementos.length) return 'ERROR: la vista sigue cargando';
  // Un desplazamiento posterior pudo sacar de pantalla un elemento ya encontrado.
  const faltan = objetivos.filter((_, i) => !elementos[i] || !enPantalla(elementos[i].getBoundingClientRect()));
  if (faltan.length) return 'ERROR: no visibles: ' + faltan.join(' | ');

  const e = Math.max(1, innerWidth / 1024); // Tamaño constante en el manual, sin importar el ancho de la ventana.
  const capa = document.createElement('div');
  capa.id = ID;
  capa.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  elementos.forEach((el, i) => {
    const r = el.getBoundingClientRect(), m = 3 * e, d = 18 * e;
    const caja = document.createElement('div'), num = document.createElement('div');
    const izq = Math.max(r.left - m, 0), sup = Math.max(r.top - m, 0);
    const der = Math.min(r.right + m, innerWidth), inf = Math.min(r.bottom + m, innerHeight);
    caja.style.cssText = `position:fixed;box-sizing:border-box;left:${izq}px;top:${sup}px;width:${der - izq}px;height:${inf - sup}px;border:${2 * e}px solid #E0004D;border-radius:${4 * e}px`;
    num.style.cssText = `position:fixed;box-sizing:border-box;left:${Math.max(izq - d * .6, 0)}px;top:${Math.max(sup - d * .6, 0)}px;width:${d}px;height:${d}px;border:${e}px solid #fff;border-radius:50%;background:#E0004D;color:#fff;font:700 ${11 * e}px/${d - 2 * e}px "Segoe UI",sans-serif;text-align:center`;
    num.textContent = i + 1;
    capa.append(caja, num);
  });
  document.body.append(capa);
  return `${elementos.length} de ${objetivos.length}`;
}, 'anotar listo')
