# Cómo actualizar el portafolio

Todo sale de un solo archivo: **`assets/profile.js`**. La portada, la timeline y el CV leen de ahí.

- **Reel:** sube el vídeo a YouTube (puede ser "no listado") y pega el ID en `reel.youtubeId`. El ID es lo que va después de `v=` en el enlace. Aparece arriba, en grande.
- **Clips por habilidad:** añádelos en `clips`, por ejemplo `{ es: "Pelea", en: "Fight", youtubeId: "..." }`.
- **WhatsApp:** pon tu número en `contact.whatsapp` con prefijo y sin espacios (ej. `34600111222`). Aparece el botón solo.
- **Ficha:** rellena peso, tallas, pelo, ojos, carnés… Lo que está vacío no se muestra.
- **Créditos:** añade o edita entradas. `featured: true` = sale en la portada. `coordinator` = nombre del coordinador.
- **Nivel de habilidades:** rellena `levelEs` y `levelEn` si quieres mostrarlo.

Después de cambiar datos, regenera el CV en PDF y la imagen para compartir:

```
node tools/build.js
```
