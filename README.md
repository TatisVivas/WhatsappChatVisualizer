# Chat Reader (WhatsApp)

Visualiza un chat exportado de WhatsApp a partir de un archivo `.txt`.

## Cómo usar

1. **Exporta tu chat** desde WhatsApp:  
   Chat → ⋮ → Exportar conversación → **Sin archivos adjuntos** → se descarga un `.txt`.

2. **Ejecuta la app**:
   ```bash
   npm install
   npm run dev
   ```

3. Abre la URL que muestra Vite (p. ej. `http://localhost:5173`), arrastra o selecciona tu `.txt` y verás el chat con estilo WhatsApp.

## Formato esperado

Líneas con este formato (como las que genera WhatsApp al exportar):

```
[DD/MM/AAAA, HH:MM:SS] Nombre: mensaje
```

En la carpeta hay un `ejemplo-chat.txt` para probar.

## Tecnologías

- **React 19** + **Vite 7** (sin backend, todo en el navegador).
- Subida de archivo por drag & drop o clic.
- Parser en TypeScript y UI tipo WhatsApp (burbujas, colores, avatares con iniciales).
