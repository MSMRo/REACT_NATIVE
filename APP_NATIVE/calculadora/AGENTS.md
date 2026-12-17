This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md


Para exportar tu proyecto de Expo como un archivo `.apk` instalable en Android, la forma más rápida es usar **EAS Build** (compila tu app en la nube sin necesidad de configurar Android Studio ni Gradle en tu computadora).

Sigue estos pasos desde la terminal dentro de la carpeta de tu proyecto (`calculadora`):

1. **Crea una cuenta gratuita en Expo**
Entra a [expo.dev](https://expo.dev) y regístrate si aún no tienes cuenta.
2. **Instala EAS CLI en tu computadora**
```bash
npm install -g eas-cli

```


*Verificación:* Ejecuta `eas --version`; si muestra un número de versión, se instaló correctamente.
3. **Inicia sesión desde la terminal**
```bash
eas login

```


Ingresa el usuario/correo y contraseña de tu cuenta de Expo.
*Verificación:* La terminal confirmará tu sesión con `Logged in`.
4. **Configura tu proyecto para compilar**
```bash
eas build:configure

```


Si te pregunta qué plataforma configurar, elige **Android** (o **All**).
*Verificación:* Verás que se creó un archivo nuevo llamado `eas.json` en la raíz de tu proyecto.
5. **Asegúrate de que genere un `.apk` en `eas.json`**
Abre el archivo `eas.json` y verifica que el perfil `preview` tenga `"buildType": "apk"` dentro de `android`:
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  }
}

```


Guarda los cambios.
6. **Genera el APK en la nube**
```bash
eas build -p android --profile preview

```


*(La primera vez te preguntará si deseas generar un nuevo Android Keystore; responde **Yes** / presiona Enter).*


7. **Descarga e instala el APK**
El proceso tardará unos minutos en la nube. Al terminar, la terminal te mostrará un **enlace de descarga** y un **código QR**.
*Verificación:* Escanea el QR con tu celular Android (o abre el enlace), descarga el archivo `.apk` y ábrelo para instalar tu app (es posible que Android te pida habilitar "Instalar apps de orígenes desconocidos").

(Nota: Si en algún momento quieres subir la app a Google Play Store en lugar de instalarla directo, se usa el perfil `production` que genera un archivo `.aab` en vez de `.apk`. Puedes consultar más detalles en la [documentación oficial de EAS Build](https://docs.expo.dev/build/introduction/).)