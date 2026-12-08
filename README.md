# Energía FM · App de radio

App móvil de **radio en línea** para la emisora **Energía FM**. Abre y suena: un botón grande para escuchar la transmisión en vivo, control de volumen y acceso directo a las redes de la emisora.

## Características

- Transmisión en vivo con **reproducir / pausar** y control de **volumen**.
- Indicador de carga mientras conecta y animación del logo mientras suena.
- Menú lateral con **Instagram, Facebook y sitio web** de la emisora.
- Pantalla de bienvenida (splash) con la marca de la emisora.
- Empaquetada como app **Android e iOS** con Capacitor.

## Tecnología

Angular + Ionic (standalone components) · Capacitor 7 (Android e iOS) · `HTMLAudioElement` para el streaming (servicio `RadioService`).

## Estructura

```
src/app/
  home/               Pantalla principal: reproductor y menú
  services/radio.ts   Servicio de audio (play, pause, volumen, estado de carga)
```

## Correrlo

```bash
npm install
npm start                 # http://localhost:4200

# Android / iOS
npm run build
npx cap sync
npx cap open android      # o: npx cap open ios
```

## Historia

La primera versión de la app se hizo en Flutter ([energiaApp](https://github.com/el-vite/energiaApp)). Esta versión 2 la reemplaza con Angular + Ionic.

---

Hecho por Luis Viteri · Quito, Ecuador
