require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Punto 9: API endpoint que recibe los datos del formulario.
app.post("/api/registro", async (req, res) => {
  const nombre = typeof req.body.nombre === "string" ? req.body.nombre.trim() : "";
  const correo = typeof req.body.correo === "string" ? req.body.correo.trim() : "";
  const token = typeof req.body.token === "string" ? req.body.token : "";

  // Validación básica de datos y token.
  if (nombre.length < 2 || nombre.length > 100 ||
      correo.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ||
      !token) {
    return res.status(400).json({
      success: false,
      message: "Datos incompletos o formato inválido. Verifica el formulario y CAPTCHA."
    });
  }

  if (!process.env.TURNSTILE_SECRET) {
    console.error("No está configurada la variable TURNSTILE_SECRET.");
    return res.status(500).json({
      success: false,
      message: "El servidor no tiene configurado el CAPTCHA."
    });
  }

  try {
    // Punto 10: el backend manda el token a Cloudflare Siteverify y evalúa success.
    const verificacion = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: process.env.TURNSTILE_SECRET,
          response: token
        })
      }
    );

    if (!verificacion.ok) {
      return res.status(502).json({
        success: false,
        message: "El servicio CAPTCHA no respondió correctamente."
      });
    }

    const resultado = await verificacion.json();

    if (resultado.success !== true) {
      // Punto 11: error cuando el token no es correcto.
      return res.status(403).json({
        success: false,
        message: "CAPTCHA inválido, vencido o ya utilizado. Verifica nuevamente."
      });
    }

    // Punto 8: los datos llegaron al backend.
    // Punto 12: respuesta de éxito solo después de verificar el token.
    // La persistencia en base de datos no forma parte de esta demostración.
    console.log("Registro validado:", { nombre, correo });

    return res.status(200).json({
      success: true,
      message: "Registro validado correctamente."
    });
  } catch (error) {
    console.error("Error de validación CAPTCHA:", error.message);
    return res.status(500).json({
      success: false,
      message: "Ocurrió un error interno al validar el CAPTCHA."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Aplicación disponible en http://localhost:${PORT}`);
});
