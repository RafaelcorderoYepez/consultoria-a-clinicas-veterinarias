# Consultoria a Clinicas Veterinarias 

Construye una aplicación web interactiva en React + Vite + TypeScript + Tailwind CSS basada en el sistema de diseño proporcionado en el archivo CSS adjunto (utilizando variables oklch, tipografías "Manrope" y "Fraunces", y componentes elegantes). La aplicación es un generador automatizado de diagnósticos, PRDs y propuestas comerciales enfocado en **clínicas veterinarias en Santiago de Chile**.

La aplicación debe contar con dos tipos de acceso independientes:

### 1. Panel de Usuario (Cliente / Dueño de Clínica Veterinaria)

Un survey multi-step interactivo para capturar requerimientos con los siguientes elementos obligatorios:

- **Header:** Título "Consultoría tecnológica", Subtítulo "Para Clínicas Veterinarias en Santiago" y un botón "Admin" para cambiar al panel de administración.

- **Stepper Header (Centrado arriba del formulario):**

  - Contenedor horizontal: `flex items-center justify-between overflow-x-auto gap-2 text-sm`

  - Pasos: 1 Contacto, 2 Negocio, 3 Presencia digital, 4 Especialidades, 5 Web avanzada, 6 Automatización.

  - Estilo activo: Fondo `bg-primary` con texto blanco; el resto en gris suave/muted. En versión mobile, mostrar únicamente el número del paso.

- **Barra de Progreso Continua:**

  - Contenedor pista: `w-full h-2 rounded-full bg-muted/60 overflow-hidden`

  - Relleno activo: `h-full bg-primary transition-all duration-300` con el porcentaje exacto según el paso actual.

- **Contenido de los Pasos y Recomendaciones Integradas:**

  - **Paso 1 (Contacto):** Nombre del contacto, Email y Teléfono.

  - **Paso 2 (Negocio):** Nombre del negocio, Razón social, Dirección, Teléfono, Horario, y selector de Público Objetivo con recomendaciones precargadas para Santiago (dueños urbanos de mascotas, familias con animales múltiples, tutores de mascotas senior). Incluir toggle con icono: "¿Qué alcance quiere solicitar?" -> Título: "Solicitar sitio web", Subtítulo: "Sitio corporativo completo con páginas core, Google Maps, WhatsApp, formulario, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales".

  - **Paso 3 (Presencia digital - condicional al toggle web):** Dominio propio (Sí/No y campo de escritura), Correo empresa, Tono de marca (Tradicional/Formal, Moderno/Cercano, Cálido/Familiar) y Preferencia de colores (hint: Azul y Turquesa).

  - **Paso 4 (Especialidades - condicional al toggle web):** Selección múltiple con especialidades veterinarias recomendadas (Medicina general y preventiva, Cirugía y traumatología, Imagenología avanzada, Laboratorio clínico, Farmacia y pet shop, Urgencias y hospitalización 24/7).

  - **Paso 5 (Funcionalidades avanzadas - condicional al toggle web):** Add-ons recomendados (Agendamiento de citas online con recordatorios, Portal del paciente/historial digital, Chatbot de triaje y FAQs con IA, e-Commerce de alimentos/medicamentos), Pasarelas de pago (Flow, Webpay, Mercado Pago, Transbank) y Módulos de IA recomendados (Asistente virtual de triaje 24/7, Generador automático de resúmenes de consulta por voz, Motor de recomendación de cuidado preventivo).

  - **Paso 6 (Automatización operativa):** Toggle de Automatización Operativa (Diagnóstico de cuellos de botella y roadmap modular: SII, Fintoc/Belvo, ERP, Previred, OCR). Si está activo, mostrar selección múltiple de procesos automatizables recomendados (Integración con SII y DTE, Conciliación bancaria automática, Gestión de inventario y caducidad de fármacos, Recordatorios multicanal de vacunación y controles para evitar no-shows).

- **Texto Legal Obligatorio en todos los pasos:** "Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros."

- **Botones de Navegación:** "Atrás", "Continuar" y en el paso final "Solicitar diagnóstico y propuesta". Al hacer clic en este último, mostrar un cuadro de éxito modal ("Diagnóstico recibido", detalle de 48 horas hábiles y botón "Volver" al paso 1).

### 2. Panel de Administración (Consultor)

- **Acceso:** Pantalla de login protegida por credenciales (Email y password).

- **Header:** Título "Panel Consultor", Subtítulo "Revisión de diagnósticos" y botón de retorno.

- **Dashboard Estadísticas:** 3 tarjetas con métricas (Total leads, Nuevos, Propuestas enviadas).

- **Listado de Solicitudes:** Tabla con Nombre de empresa, Contacto, Email, Estado y botón "Revisar".

### 3. Pantalla de Detalle de la Solicitud (Consultor)

- **Header:** Botón de retorno, datos de la empresa y contacto, y 3 botones de acción superior: "Guardar", "Descargar .PDF" (de la pestaña activa) y "Aprobador y enviar propuesta por email" (abre cliente de correo con la propuesta adjunta).

- **Diseño a 2 columnas:**

  - **Columna 1:** Diagnóstico, Motor de precios, y Notas y condiciones (Términos de pago y observaciones del consultor).

  - **Columna 2 (Sistema de 3 pestañas con botón para copiar archivo .md en cada una):**

    1. *Website PRD:* Todos los datos base y seleccionados del sitio web.

    2. *Automation Blueprint:* Roadmap de automatización y procesos seleccionados.

    3. *Propuesta comercial completa:* Título, datos y vigencia, resumen ejecutivo, objetivo, alcance web detallado, especialidades, add-ons, pasarelas, inversión detallada, cumplimiento normativo (Ley 19.628, Ley 19.799, Normativa SII y widget de accesibilidad WCAG 2.1 AA con controles de tipografía, contraste y dislexia), plan de trabajo (Sprint Roadmap de 3 sprints), condiciones de pago, SLA y mantenimiento (99.5% uptime, soporte P1 < 4 hrs), supuestos/exclusiones, notas del consultor, cuadro de aceptación y firma a 2 columnas (Cliente / Consultor) y el rótulo final de "Documento confidencial".

Implementa toda la lógica de estado en React para que los datos fluyan correctamente desde el survey de usuario hasta el panel de administración y sus respectivas vistas de documentos.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/01460199-2323-4597-ac20-133c7ab8b4b3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
