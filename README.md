
# REWEAR 👕♻️

Aplicación web de compraventa de moda de segunda mano desarrollada con React y conectada a una API REST propia, que utiliza MongoDB para almacenar los productos.

El proyecto forma parte de la PEC 4 y consiste en conectar la interfaz diseñada previamente con el backend desarrollado en la PEC 3.

## 🌐 Enlaces del proyecto

- **Frontend desplegado:** https://rewear-frontend-pec4.vercel.app/
- **Repositorio frontend:** https://github.com/abrahammeza17/rewear-frontend-pec4
- **Repositorio backend:** https://github.com/abrahammeza17/pec-api
- **API desplegada:** https://pec-api.vercel.app/api

## 🛠️ Tecnologías utilizadas

### Frontend
- React
- Vite
- JavaScript
- CSS
- Fetch API
- Hooks de React (`useState`, `useEffect`)

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- API REST

## ✨ Funcionalidades

- Listado dinámico de productos desde MongoDB.
- Creación de productos mediante formulario.
- Edición de productos existentes.
- Eliminación de productos.
- Visualización de nombre, descripción, categoría, talla y precio.
- Gestión de estados de carga y errores.
- Diseño responsive y componentes reutilizables.

## 📁 Estructura del frontend

```text
rewear-frontend/
├── public/
│   └── imagenes/
├── src/
│   ├── components/
│   │   └── ProductForm.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js
- npm
- Acceso a la API desplegada o backend local

### 1. Clonar el repositorio

```bash
git clone https://github.com/abrahammeza17/rewear-frontend-pec4.git
```

### 2. Acceder al proyecto

```bash
cd rewear-frontend-pec4
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=https://pec-api.vercel.app/api
```

### 5. Ejecutar la aplicación

```bash
npm run dev
```

Vite mostrará la dirección local para acceder a la aplicación.

## 🔐 Variables de entorno

La aplicación utiliza una variable de entorno para configurar la URL de la API.

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API REST |

El archivo `.env` no debe subirse al repositorio.

Se proporciona un archivo `.env.example` para indicar la configuración necesaria.

## 🔌 Endpoints utilizados

La API REST permite realizar operaciones CRUD sobre los productos.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/products` | Obtener listado de productos |
| GET | `/products/:id` | Obtener producto por identificador |
| POST | `/products` | Crear un producto |
| PUT | `/products/:id` | Actualizar un producto |
| DELETE | `/products/:id` | Eliminar un producto |

## 🔄 Flujo de funcionamiento

```mermaid
flowchart TD
    A[Usuario] --> B[Interfaz React]
    B --> C[Servicio API - Fetch]
    C --> D[API REST Express]
    D --> E[MongoDB]
    E --> D
    D --> C
    C --> B
    B --> F[Renderizado de productos]
```

## 🧩 Organización del código

- **pages:** contiene las páginas principales de la aplicación.
- **components:** contiene componentes reutilizables, como el formulario de productos.
- **services:** centraliza las peticiones HTTP a la API.
- **App.css e index.css:** contienen los estilos de la interfaz.

## 📦 Despliegue

El frontend está desplegado en Vercel y utiliza la API REST desplegada también en Vercel.

La variable `VITE_API_URL` debe configurarse en las variables de entorno del proyecto frontend de Vercel.

## 🎓 PEC 4

Objetivos desarrollados:

- Aplicación creada con React.
- Conexión con API REST de la PEC 3.
- Obtención dinámica de datos mediante GET.
- Creación de registros mediante POST.
- Uso de `useState` y `useEffect`.
- Gestión de estados de carga y error.
- Separación entre páginas, componentes y servicios.
- Configuración mediante variables de entorno.
- Funcionalidades adicionales de edición y eliminación mediante PUT y DELETE.
