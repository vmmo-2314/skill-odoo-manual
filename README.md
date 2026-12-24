<div align="center">

# `skill-odoo-manual`

**Skill para agentes de IA que genera manuales paso a paso de Odoo en HTML listo para imprimir/PDF, con capturas en vivo y anotaciones numeradas automáticamente.**

[![License: MIT](https://img.shields.io/badge/License-MIT-714B67.svg)](./LICENSE)
[![Odoo](https://img.shields.io/badge/Odoo-17%20%7C%2018%20%7C%2019%20%7C%2020-714B67?logo=odoo&logoColor=white)](https://www.odoo.com/)
[![MCP Compatible](https://img.shields.io/badge/MCP-agy--chrome-4F46E5)](https://github.com/vmmo2314/antigravity-bridge-chrome)
[![Agents](https://img.shields.io/badge/Compatible-Antigravity%20%7C%20Claude%20Code%20%7C%20Cursor-111827)](#instalación)

</div>

---

## ¿Qué hace esta skill?

Documenta cualquier proceso de tu Odoo abierto en Chrome:

- Recorre el flujo real con [`antigravity-bridge-chrome`](https://github.com/vmmo2314/antigravity-bridge-chrome) (`agy-chrome`).
- Captura cada paso con la vista cargada y numera los botones y campos que se usan.
- Revisa las capturas antes de entregar.
- Genera un `manual.html` con textos breves y la marca de la empresa, listo para PDF.

---

## Ejemplo real generado con esta skill

### Flujo · Cambiar la contraseña a un usuario (Ajustes → Usuarios en Odoo 20)

| Paso 1 — Ajustes → Usuarios y empresas → Usuarios | Paso 3 — Menú de acciones → Cambiar contraseña |
| :---: | :---: |
| ![Menú Usuarios y empresas con anotaciones 1 y 2](./assets/usuarios-menu-ajustes.jpg) | ![Menú de acciones en ficha de usuario](./assets/usuarios-cambiar-contrasena.jpg) |

| Paso 4 — Control de acceso (verificación de admin) | Paso 5 — Asistente Change Password |
| :---: | :---: |
| ![Modal Control de acceso con anotaciones 1 y 2](./assets/usuarios-control-acceso.jpg) | ![Modal Change Password con campos numerados](./assets/usuarios-modal-password.jpg) |

---

## Requisitos

- Un agente de IA compatible con skills (`SKILL.md`): **Google Antigravity**, **Claude Code**, **Cursor**, **Windsurf**, **Codex CLI**, etc.
- El puente de navegador **[`antigravity-bridge-chrome`](https://github.com/vmmo2314/antigravity-bridge-chrome)** instalado y conectado a tu Chrome con una sesión de Odoo abierta. La skill lo necesita para controlar el navegador y tomar las capturas; sin él no puede generar manuales. Si no lo tienes, sigue su [guía de instalación](https://github.com/vmmo2314/antigravity-bridge-chrome#instalación).

---

## Instalación

### En Google Antigravity

Copia (o clona) este repositorio dentro de tu carpeta de skills:

```bash
# macOS / Linux
git clone https://github.com/vmmo-2314/skill-odoo-manual.git ~/.gemini/config/skills/odoo-manual
```

```powershell
# Windows (PowerShell)
git clone https://github.com/vmmo-2314/skill-odoo-manual.git "$env:USERPROFILE\.gemini\config\skills\odoo-manual"
```

### En Claude Code / otros agentes compatibles con `SKILL.md`

```bash
# Global en Claude Code
git clone https://github.com/vmmo-2314/skill-odoo-manual.git ~/.claude/skills/odoo-manual
```

*(También puedes colocarlo dentro de `.agents/skills/odoo-manual/` en cualquier proyecto específico.)*

---

## Cómo usarla

Con tu instancia de Odoo abierta en Chrome y el bridge `agy-chrome` en estado **`ON`**, simplemente pídele al agente algo como:

> *"Hazme un manual paso a paso con capturas del flujo de Ventas hasta facturación en mi ventana abierta de Odoo."*

> *"Documenta cómo cambiarle la contraseña a un usuario interno en Odoo y guárdalo en HTML listo para PDF."*

> *"Genera el manual de recepción de compras e inventario en Odoo destacando cada botón en orden."*

> *"/odoo-manual help"* muestra la ayuda de la skill.

### Salida generada

```text
manuales/
└── <nombre-del-proceso>/
    ├── manual.html        # Documento final listo para abrir o imprimir a PDF
    └── img/
        ├── paso-01.jpg
        ├── paso-02.jpg
        └── ...
```

---

## Estructura del repositorio

```text
skill-odoo-manual/
├── SKILL.md          # Instrucciones de la skill para el agente
├── template.html     # Plantilla HTML/CSS base para los manuales
├── anotar.js         # Dibuja los recuadros numerados y confirma que estén todos
├── assets/           # Capturas reales de ejemplo usadas en este README
├── README.md         # Documentación del proyecto
└── LICENSE           # Licencia MIT
```

---

## Identidad de marca

Cada manual lleva el logo y los colores de la empresa. Defínelos una vez y se reutilizan:

> *"Define la marca de Acme: este logo, principal #0B3D91 y secundario #F2A900."*

> *"¿Ya está definida la marca de Acme?"*

Se guardan en `manuales/marcas/<empresa>/`. Si no los defines, se usan los de la empresa activa en Odoo o, si no tiene, los de la plantilla, sin logo.

---

## Licencia

Distribuido bajo licencia [MIT](./LICENSE).
