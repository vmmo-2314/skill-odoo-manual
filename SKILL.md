---
name: odoo-manual
description: >-
  Genera manuales paso a paso de procesos en Odoo en formato HTML listo para
  imprimir/PDF, con capturas anotadas en vivo vía agy-chrome siguiendo una
  plantilla fija con el logo y los colores de la empresa. También sirve para
  consultar, definir o cambiar esa identidad de marca.
---

# Generador de Manuales Odoo (`odoo-manual`)

**Requisito:** las herramientas `chrome_*` de `agy-chrome`. Si no están disponibles, detente e indica al usuario que instale el puente desde https://github.com/vmmo2314/antigravity-bridge-chrome; no lo instales sin que lo pida.

Cuando el usuario pida documentar un proceso en Odoo:

1. **Lee la plantilla:** `template.html` (en el mismo directorio de esta skill) y **resuelve la marca** como indica la sección «Identidad de marca».
2. **Recorre el flujo en vivo en Odoo** con `agy-chrome` y captura cada paso antes de ejecutar su transición, para que el botón o estado siga visible. No uses un registro ya terminado donde el botón desapareció. En cada paso:
   1. **Anota** con `anotar.js` (en el directorio de esta skill); no escribas tu propio código de recuadros. Pasa el contenido completo del archivo a `chrome_eval` en el parámetro `expression`. Hazlo una vez, y de nuevo solo si la página se recargó (`anotar is not defined`). Después basta con:
      `chrome_eval(expression="await anotar('Confirmar', 'css:.o_field_widget[name=partner_id]')", tabId=...)`
      Pasa los elementos en el orden de uso: por su texto visible exacto o, si no tienen o se repite, con `css:` y un selector. El script espera la carga y numera los recuadros.
   2. **Captura solo si responde `N de N`:**
      `chrome_screenshot(savePath="<ruta absoluta>/manuales/<slug>/img/paso-01.jpg", tabId=...)`
      Guarda el archivo, reemplaza el anterior y responde `Saved`. No copies archivos, no pidas la imagen ni pases `maxWidth` o `quality`: ya guarda en alta calidad. Si no responde `Saved`, detente y avisa: el puente está desactualizado o falló.
      Si `anotar` responde `ERROR`, corrige el elemento indicado y repite. Nunca captures sin recuadros: todo paso destaca al menos un elemento.
   3. **Sigue con el próximo paso.** `anotar` quita los recuadros anteriores; al terminar el recorrido, límpialos con `anotar()`.
3. **Revisa una sola captura:** abre `paso-01.jpg` con `read_file` para confirmar que los recuadros salen; no abras las demás. La carpeta `manuales` va en el Escritorio del usuario, nunca dentro de la carpeta de la skill.
4. **Genera `manuales/<slug>/manual.html`** copiando la estructura de `template.html` y rellenando título, módulo, fecha y cada paso con su imagen relativa (`img/paso-01.jpg`). Aplica la marca: escribe sus colores en `--accent` y `--accent-2`, copia el logo a `manuales/<slug>/img/` y ajusta el `src` y el `alt` del `<img>` dentro de `.logos`. Redacta según la sección «Redacción», en HTML: negritas con `<strong>`, nunca con `**`. Abre el HTML y comprueba que el logo carga y se distingue sobre el fondo blanco de la portada.
5. **Valida que estén todas las imágenes** antes de entregar, siempre que crees o modifiques un manual: compara con un comando los `src="img/..."` de `manual.html` con los archivos de `img/`, sin abrir las imágenes. Si rehiciste capturas, comprueba también que su fecha de modificación sea de esta ejecución.
   - **Completas:** no captures nada ni abras Odoo para esto.
   - **Faltan capturas:** toma solo esas, con las reglas del paso 2, el mismo nombre de archivo y la numeración que cita el texto del paso. No abras las demás.
   - **Falta el logo:** cópialo de `manuales/marcas/<empresa>/`.
6. **Desconecta la pestaña** si la usaste (`chrome_tabs(action="detach", ...)`).

## Redacción

Textos concisos, profesionales y claros. La captura muestra; el texto solo indica qué hacer.

- **Título del paso:** verbo en infinitivo y objeto, máximo 8 palabras.
- **Descripción:** una o dos frases en imperativo, máximo 35 palabras. Cita los números de la captura y los nombres exactos de la interfaz.
- **Nota:** solo si omitirla puede causar un error. Una frase, máximo una por paso.
- **Sin relleno:** nada de introducciones, saludos, «a continuación», explicaciones de lo obvio ni repetir el título en la descripción.
- **Sin emojis.**

Mal: «A continuación, procederemos a dirigirnos al botón Confirmar, el cual nos permitirá llevar a cabo la confirmación de nuestro pedido.»
Bien: «Revisa las cantidades (1) y haz clic en `<strong>Confirmar</strong>` (2).»

Antes de entregar, relee cada paso y borra toda palabra que no cambie la instrucción.

## Identidad de marca

Cada empresa tiene su carpeta `manuales/marcas/<empresa>/` (en el Escritorio), con el logo y un `marca.json`:

```json
{
  "empresa": "Nombre de la empresa",
  "instancia": "empresa.odoo.com",
  "logo": "logo.png",
  "color_principal": "#714B67",
  "color_secundario": "#017E84"
}
```

`color_principal` va en `--accent` y `color_secundario` en `--accent-2`. No toques los demás colores de la plantilla: se derivan de esos dos.

Usa la primera fuente que tenga cada dato:

1. **El usuario:** logo o colores que indique en la conversación.
2. **La marca guardada** cuyos `empresa` e `instancia` coincidan con la empresa activa en Odoo. Nunca uses la de otra empresa.
3. **Odoo**, solo lectura: `name`, `primary_color`, `secondary_color` y `logo` de la empresa activa en `res.company` (logo en `/web/image/res.company/<id>/logo`). Descarta el logo genérico de Odoo y el marcador «Your logo».
4. **El logo:** si faltan colores, toma sus dos dominantes, sin contar blanco, negro ni grises. Si solo hay uno, úsalo en ambos.
5. **La plantilla:** conserva sus colores y elimina el `<img>` de `.logos`.

Guarda el resultado en la carpeta de la empresa, salvo que todo venga de la plantilla: colores en `#RRGGBB` y logo con su extensión real. No detengas el manual para preguntar por la marca; al entregar, di en una línea qué logo y colores usaste y su origen.

- **Consultar la marca:** lee `manuales/marcas/` y responde qué empresas tienen marca, con su logo y colores. No modifiques nada.
- **Definir o cambiar la marca:** actualiza solo esa carpeta. No generes manuales ni cambies los existentes, salvo que lo pida.

## Ayuda

Si el usuario pide la ayuda de la skill (`/odoo-manual help`, «ayuda»), muestra solo esto, sin abrir Odoo ni generar nada:

> **odoo-manual**: manuales de procesos en Odoo con capturas numeradas, en HTML listo para PDF.
>
> **Requisitos:** Odoo abierto en Chrome con sesión iniciada y `agy-chrome` conectado (https://github.com/vmmo2314/antigravity-bridge-chrome).
>
> **Crear un manual:** «Hazme el manual de recepción de compras en Odoo».
>
> **Consultar la marca:** «¿Ya está definida la marca de Acme?»
>
> **Definir o cambiar la marca:** «Define la marca de Acme: este logo, principal #0B3D91 y secundario #F2A900».
>
> **Sin marca definida:** se usa la de la empresa activa en Odoo o, si no tiene, la de la plantilla, sin logo.
>
> **Archivos:** manuales en `Escritorio/manuales/<proceso>/`; marcas en `Escritorio/manuales/marcas/<empresa>/`.
