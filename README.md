# Portfolio Feedback API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![REST API](https://img.shields.io/badge/REST-API-009688?style=for-the-badge&logo=api&logoColor=white)

Una API RESTful robusta y escalable para gestionar feedbacks de portfolio, construida con Node.js, Express y MongoDB. Perfecta para recopilar y administrar comentarios de usuarios en proyectos de portfolio personal.

## ✨ Características

- **🔧 CRUD Completo** - Crear, leer, actualizar y eliminar feedbacks
- **📄 Paginación Inteligente** - Sistema de paginación para grandes volúmenes de datos
- **⭐ Sistema de Rating** - Calificaciones de 1 a 5 estrellas
- **🎯 Feedbacks Destacados** - Marcado y filtrado de comentarios destacados
- **🛡️ Validación de Datos** - Validación robusta con Mongoose
- **🌐 CORS Habilitado** - Compatibilidad cross-origin
- **⚡ Manejo de Errores** - Respuestas de error consistentes y informativas
- **🔒 Validación de IDs** - Verificación de ObjectId de MongoDB

## 🚀 Comenzando

### Prerrequisitos

- Node.js (v14 o superior)
- MongoDB (local o Atlas)
- npm o yarn

### Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd portfolio-feedback-api
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
```
Editar el archivo `.env`:
```env
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/
PORT=5000
```

4. **Ejecutar la aplicación**
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

La API estará disponible en `http://localhost:5000`

## 📚 Documentación de la API

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 📝 Crear Feedback
- **Método:** `POST`
- **Ruta:** `/feedback`
- **Descripción:** Crea un nuevo feedback
- **Body:**
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "message": "Excelente trabajo en el portfolio!",
  "rating": 5,
  "project": "portfolio"
}
```
- **Respuesta Exitosa (201):**
```json
{
  "success": true,
  "message": "¡Gracias por tu feedback!",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "message": "Excelente trabajo en el portfolio!",
    "rating": 5,
    "project": "portfolio",
    "isFeatured": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### 📄 Obtener Feedbacks (Paginado)
- **Método:** `GET`
- **Ruta:** `/feedback`
- **Descripción:** Obtiene lista de feedbacks con paginación
- **Query Parameters:**
  - `page` (opcional): Número de página (default: 1)
  - `limit` (opcional): Items por página (default: 10)
- **Ejemplo:** `GET /api/feedback?page=1&limit=5`
- **Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

#### ⭐ Obtener Feedbacks Destacados
- **Método:** `GET`
- **Ruta:** `/feedback/featured`
- **Descripción:** Obtiene los últimos 5 feedbacks destacados
- **Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Juan Pérez",
      "message": "Excelente trabajo!",
      "rating": 5,
      "isFeatured": true,
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### ✏️ Actualizar Feedback
- **Método:** `PUT`
- **Ruta:** `/feedback/:id`
- **Descripción:** Actualiza un feedback existente
- **Parámetros:**
  - `id` (path): ID del feedback a actualizar
- **Body:** (campos opcionales)
```json
{
  "name": "Nombre actualizado",
  "email": "nuevo@email.com",
  "message": "Mensaje actualizado",
  "rating": 4,
  "project": "nuevo-proyecto",
  "isFeatured": true
}
```
- **Respuesta Exitosa (200):**
```json
{
  "success": true,
  "message": "Feedback actualizado correctamente",
  "data": { ...feedback_actualizado }
}
```

#### 🗑️ Eliminar Feedback
- **Método:** `DELETE`
- **Ruta:** `/feedback/:id`
- **Descripción:** Elimina un feedback permanentemente
- **Parámetros:**
  - `id` (path): ID del feedback a eliminar
- **Respuesta Exitosa (200):**
```json
{
  "success": true,
  "message": "Feedback eliminado correctamente"
}
```

## 🗄️ Modelo de Datos

### Esquema Feedback

| Campo | Tipo | Requerido | Default | Validaciones |
|-------|------|-----------|---------|-------------|
| `name` | String | ✅ | - | Trim aplicado |
| `email` | String | ✅ | - | Trim aplicado |
| `message` | String | ✅ | - | Trim aplicado |
| `project` | String | ❌ | `'portfolio'` | - |
| `rating` | Number | ❌ | `5` | Min: 1, Max: 5 |
| `isFeatured` | Boolean | ❌ | `false` | - |
| `createdAt` | Date | ❌ | `Date.now` | - |

## 🛠️ Estructura del Proyecto

```
portfolio-feedback-api/
├── server.js              # Punto de entrada de la aplicación
├── models/
│   └── Feedback.js        # Modelo de datos Mongoose
├── package.json           # Dependencias y scripts
├── .env                   # Variables de entorno (no committear)
└── README.md             # Documentación
```

## ⚙️ Configuración

### Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `MONGODB_URI` | URI de conexión a MongoDB | `mongodb+srv://user:pass@cluster.mongodb.net/` |
| `PORT` | Puerto del servidor | `5000` |

### Scripts Disponibles

```bash
npm start      # Inicia en producción
npm run dev    # Inicia en desarrollo con nodemon
```

## 🔧 Ejemplos de Uso

### Ejemplo: Crear Feedback con cURL

```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "María García",
    "email": "maria@example.com",
    "message": "Me encanta tu trabajo!",
    "rating": 5
  }'
```

### Ejemplo: Actualizar Feedback

```bash
curl -X PUT http://localhost:5000/api/feedback/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "isFeatured": true,
    "rating": 5
  }'
```

## 🚨 Manejo de Errores

La API utiliza un formato consistente para respuestas de error:

```json
{
  "success": false,
  "message": "Descripción del error para el usuario",
  "error": "Detalle técnico del error (solo en desarrollo)"
}
```

### Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| `200` | ✅ Éxito |
| `201` | ✅ Recurso creado |
| `400` | ❌ Solicitud incorrecta |
| `404` | ❌ Recurso no encontrado |
| `500` | ❌ Error interno del servidor |

## 🧪 Testing

Para probar la API, puedes usar herramientas como:

- **Postman**
- **Thunder Client** (VS Code)
- **cURL**
- **Insomnia**

### Colección de Pruebas

Importa esta colección en Postman:

```json
{
  "info": {
    "name": "Portfolio Feedback API",
    "description": "Colección para testing de la API de Feedback"
  },
  "item": [
    {
      "name": "Crear Feedback",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Test User\",\n  \"email\": \"test@example.com\",\n  \"message\": \"This is a test feedback\",\n  \"rating\": 5\n}"
        },
        "url": "http://localhost:5000/api/feedback"
      }
    }
  ]
}
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 📞 Soporte

Si encuentras algún problema o tienes preguntas:

1. Revisa la documentación
2. Abre un issue en el repositorio
3. Contacta al mantenedor del proyecto

---

**¿Listo para empezar?** ⚡ Configura tu entorno y comienza a recibir feedback en tu portfolio hoy mismo!