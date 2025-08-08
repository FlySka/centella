# Centella

Centella es un sitio web construido con Django + Wagtail + Tailwind CSS como base de diseño moderno. Este repositorio corresponde a la implementación inicial de la landing page con navegación adaptable (navbar responsiva) y selector de idioma.

---

## Estructura del proyecto

```
centella/
├── centella/
│   ├── static/
│   │   └── css/
│   │       └── tailwind.css       # Archivo generado desde Tailwind
│   ├── templates/
│   │   ├── base.html              # Plantilla base
│   │   └── partials/
│   │       └── navbar.html        # Navbar reusable
│   └── js/
│       └── centella.js            # Script para mostrar/ocultar menú móvil
├── theme/
│   └── input.css                  # Archivo de entrada de Tailwind
├── tailwind.config.js            # Configuración de Tailwind
├── package.json                  # Configuración de npm y scripts
├── LICENSE                       # Licencia MIT
└── README.md                     # Este archivo
```

## Instalación de Tailwind CSS

1. Asegúrate de tener `Node.js` y `npm` instalados.
2. Inicializa el proyecto:

```bash
npm install
```

3. Para generar el CSS en modo desarrollo:

```bash
npm run dev:css
```

4. Para generar el CSS minificado para producción:

```bash
npm run build:css
```

## Navbar responsiva

- El menú superior se adapta a dispositivos móviles, ocultando los enlaces y mostrando un botón de "hamburguesa".
- Se puede cambiar el idioma entre español e inglés usando un selector de idioma funcional.
- El archivo JS `centella.js` gestiona el comportamiento del botón hamburguesa.

## Internacionalización

- Se usa `{% trans "Texto" %}` para traducir títulos y enlaces.
- El selector de idioma funciona enviando el idioma a la ruta `/i18n/setlang/`.

## Estilo

- Tailwind CSS v3.4 está configurado y funciona correctamente.
- La plantilla es limpia, moderna y responsiva.

## Próximos pasos

- Implementar más secciones del landing page (ej. About, Contacto).
- Agregar más enlaces dinámicos al menú.
- Conectar con modelos Wagtail dinámicos.
- Agregar pruebas y deploy automático.

---

## Licencia

Este proyecto está licenciado bajo los términos de la [Licencia MIT](LICENSE).