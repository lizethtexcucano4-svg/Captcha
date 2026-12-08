# Proyecto: Implementación de CAPTCHA en formulario web

Práctica de Desarrollo de Código Seguro. Formulario con Cloudflare Turnstile y un backend Node.js/Express que verifica el token en el servidor antes de responder que el registro fue exitoso.

## Requisitos
- Node.js 18 o superior.
- Cuenta de Cloudflare y un widget Turnstile.
- Navegador web.

## Configuración local
1. Descarga o clona el repositorio.
2. En la terminal, dentro de la carpeta del proyecto, ejecuta:
   ```bash
   npm install
   ```
3. Copia `.env.example` como `.env`.
4. En `.env`, pega la Secret Key real de Turnstile en `TURNSTILE_SECRET`.
5. En `public/index.html`, reemplaza `TU_SITE_KEY` por la Site Key pública.
6. En el panel de Turnstile configura el hostname que usarás. Para pruebas, consulta las claves de prueba oficiales de Cloudflare.
7. Inicia el servidor:
   ```bash
   npm start
   ```
8. Abre `http://localhost:3000`.

## Endpoint
`POST /api/registro`

El frontend envía JSON con `nombre`, `correo` y `token`. El backend envía el token a Cloudflare Siteverify y revisa que `success` sea `true`. La clave secreta nunca se envía al navegador.

## Cómo se cumplen los puntos 6 al 14
- **6.** El formulario contiene el widget Turnstile.
- **7.** El widget solicita y obtiene el token de CAPTCHA.
- **8.** El frontend envía nombre, correo y token al backend.
- **9.** El backend implementa `POST /api/registro`.
- **10.** El backend recibe el token y lo valida con Cloudflare Siteverify.
- **11.** Si el token falla, devuelve HTTP 403 y mensaje de error.
- **12.** Si el token es válido, el backend responde con éxito.
- **13.** El frontend muestra “¡Registro realizado con éxito!”.
- **14.** El proyecto se puede publicar en GitHub con estos archivos.

## Pruebas y evidencias
Toma capturas de:
1. Formulario con el widget CAPTCHA visible.
2. Formulario enviado con CAPTCHA sin completar (mensaje de validación).
3. Respuesta de error con token inválido o vencido.
4. Respuesta de éxito con CAPTCHA válido.
5. Terminal mostrando el servidor iniciado y el endpoint atendiendo la petición.
6. Repositorio de GitHub publicado.

## Seguridad
- La Secret Key se guarda en `.env`, que está excluido de Git.
- No se debe aceptar un registro solo porque el CAPTCHA se completó en el navegador; el backend debe verificarlo.
- El token de Turnstile es de un solo uso y puede vencer.
- Esta práctica valida el formulario, pero **no almacena los registros en una base de datos**. El mensaje de éxito representa una demostración de registro validado.

## Publicación
Puedes subir el código a GitHub. Para que el formulario funcione públicamente, el backend Node.js también debe estar desplegado en un hosting que ejecute Node.js y tenga configurada la variable `TURNSTILE_SECRET`. GitHub Pages por sí solo solo sirve archivos estáticos y no ejecuta `server.js`.

## Fuentes técnicas
- Cloudflare. (s. f.). *Turnstile*. https://developers.cloudflare.com/turnstile/
- Cloudflare. (s. f.). *Server-side validation*. https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- Express. (s. f.). *Express web framework*. https://expressjs.com/
