# 🚨 RescueMap

### *Mapa para la coordinación de ayuda durante desastres naturales*

**RescueMap** es una plataforma colaborativa que permite a ciudadanos, voluntarios y organizaciones reportar, visualizar y gestionar necesidades en tiempo real mediante un mapa interactivo.

Su objetivo es centralizar la información de una emergencia para facilitar la coordinación de la ayuda, priorizar los casos más urgentes y evitar la duplicidad de esfuerzos.

---

# 🌎 Problema

Durante un desastre natural, la información suele estar dispersa entre redes sociales, llamadas telefónicas y aplicaciones de mensajería. Esto dificulta responder preguntas como:

* ¿Dónde se necesita ayuda?
* ¿Qué tipo de ayuda se requiere?
* ¿Qué reportes ya están siendo atendidos?
* ¿Qué zonas tienen mayor prioridad?

La falta de una plataforma centralizada puede retrasar la atención y reducir la eficiencia de los equipos de respuesta.

---

# 🎯 Objetivo

Desarrollar una plataforma que permita coordinar la respuesta ante desastres mediante un mapa colaborativo donde ciudadanos puedan reportar incidentes y necesidades, y voluntarios u organizaciones puedan gestionar esos reportes de manera organizada.

---

# 👥 Usuarios

### Ciudadanos

Personas afectadas por el desastre que necesitan reportar una emergencia o solicitar apoyo.

### Voluntarios

Personas que desean brindar ayuda y atender reportes cercanos.

### Organizaciones

ONGs, instituciones y equipos de respuesta encargados de coordinar recursos y monitorear la situación.

---

# 🚀 Funcionalidades

## Ciudadanos

* Crear un reporte.
* Seleccionar la ubicación en el mapa.
* Elegir el tipo de necesidad.
* Agregar una descripción.
* Adjuntar imágenes (opcional).

### Tipos de reporte

* 🚨 Personas atrapadas
* 💧 Agua
* 🍞 Alimentos
* 💊 Medicamentos
* 🏠 Refugio
* 🚧 Carreteras bloqueadas
* ⚠️ Infraestructura dañada
* 📌 Otro

---

## Voluntarios y organizaciones

* Visualizar reportes en un mapa.
* Filtrar por categoría o prioridad.
* Tomar un reporte para atenderlo.
* Actualizar el estado del reporte.
* Consultar información detallada del incidente.

### Estados del reporte

* 🟡 Pendiente
* 🔵 En camino
* 🟢 Atendido
* ⚪ Cerrado

---

# 🔄 Flujo del sistema

1. Un ciudadano crea un reporte.
2. El sistema registra la ubicación y la información del incidente.
3. El reporte aparece en el mapa en tiempo real.
4. Un voluntario u organización toma el caso.
5. El estado cambia a **En camino**.
6. Una vez resuelto, el reporte se marca como **Atendido**.

---

# 🛠️ Tecnologías

## Frontend

* React + Vite + TypeScript
* TailwindCSS
* react-leaflet
* PWA manifest para soporte offline futuro

## Backend

* Node.js + Express + TypeScript
* Prisma ORM
* Integración con servicios externos de alertas sísmicas

## Base de datos

* PostgreSQL + PostGIS

## Despliegue

* Docker

---

# 📈 Funcionalidades Extras

* 🤖 Priorización automática de reportes mediante IA o reglas sencillas.
* 📍 Detección de reportes duplicados.
* 📡 Soporte offline (PWA) para zonas con conectividad limitada.
* 🔔 Notificaciones en tiempo real.
* 💬 Integración con WhatsApp o Telegram para facilitar el envío de reportes.

---

# 🏗️ Arquitectura

```text
                  Ciudadanos
                      │
                      │ Crear reporte
                      ▼
      Frontend (React + Vite + Leaflet)
                      │
      Backend (Node.js + Express + Prisma)
                      │
        PostgreSQL + PostGIS
                      │
        OpenStreetMap + Leaflet
                      ▲
                      │
        Voluntarios y Organizaciones
```

---

# 💙 Impacto esperado

RescueMap busca mejorar la coordinación durante situaciones de emergencia al proporcionar una plataforma única donde ciudadanos, voluntarios y organizaciones puedan colaborar en tiempo real.

Con ello se espera:

* Reducir los tiempos de respuesta.
* Centralizar la información de la emergencia.
* Priorizar los casos más críticos.
* Optimizar la asignación de recursos.
* Evitar esfuerzos duplicados.
* Facilitar la toma de decisiones por parte de los equipos de respuesta.

---

# 🤝 Contribuciones

Toda contribución es bienvenida. Si deseas participar en el desarrollo de RescueMap, puedes crear un Issue o enviar un Pull Request con mejoras, nuevas funcionalidades o correccioneso o ponerse en contacto al correo samanthasaavedra.dev@gmail.com o en discord @saidavaas
