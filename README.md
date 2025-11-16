# API Transportista

API sencilla en Node.js + Express + PostgreSQL para gestionar conductores.

## Endpoints

- `GET /`  
  Prueba rápida, devuelve mensaje JSON.

- `POST /conductores`  
  Registra un conductor nuevo.  
  Body JSON:
  ```json
  {
    "nombre": "Juan",
    "apellido": "Perez",
    "licencia": "ABC123",
    "telefono": "555-1234"
  }
  ```

- `GET /conductores/:licencia`  
  Devuelve un conductor por su licencia.

- `GET /conductores`  
  Devuelve la lista completa de conductores.

## Variables de entorno (Render y local)

- `DB_HOST`
- `DB_PORT` (por defecto 5432)
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_SSL` (en Render usualmente `true`)

## SQL

En la carpeta `sql` tienes `create_tables.sql` para crear la tabla `conductores`.