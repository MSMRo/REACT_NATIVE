# Tutorial de React-Native

## Crear una app 

```bash
$ npx create-expo-app@latest
$ cd $(PROYECTO-FOLDER)
$ npm run web # npm start

# Otra forma
$ npx create-expo-app mi-app-en-blanco --template blank
$ cd mi-app-en-blanco
$ npx expo start
```

[VIDEO](https://www.youtube.com/watch?v=U23lNFm_J70&t=5588s)

## Componentes
En React Native, elementos como <View/> y <Text/> se llaman componentes (específicamente, Core Components o componentes principales). Son los bloques básicos con los que construyes la interfaz de tu app, ya que en móvil no existe HTML (<div>, <p>, <img>, etc.).

¿Por qué empiezan con mayúscula?
Es una regla obligatoria de React (JSX) para diferenciar qué es un componente y qué es una etiqueta nativa de HTML:

- Mayúscula (<View>, <Text>, <MiBoton>): React entiende que es un componente (una función o clase que se importó o creó en JavaScript).
- Minúscula (<div>, <p>, <span>): React los interpreta como etiquetas HTML estándar de la web. Como React Native compila a vistas nativas de Android e iOS (no a un navegador), usar etiquetas en minúscula como <div> dará un error.

### ¿Qué otros componentes básicos existen?
Además de <View> y <Text>, React Native incluye varios componentes principales listos para importar desde 'react-native':

| Componente | Equivalente en Web | Para qué sirve |
| :--- | :--- | :--- |
| `<View>` | `<div>` | Contenedor para agrupar y dar estilo/layout a otros elementos. |
| `<Text>` | `<p>`, `<span>`, `<h1>` | Mostrar texto. Todo texto en React Native debe ir dentro de un `<Text>`. |
| `<Image>` | `<img>` | Mostrar imágenes locales o desde una URL. |
| `<TextInput>` | `<input>` | Campo de texto para que el usuario escriba (formularios, buscadores). |
| `<ScrollView>` | `<div>` con overflow | Contenedor que permite hacer scroll cuando el contenido es más largo que la pantalla. |
| `<Pressable>` | `<button>` / `<a>` | Envuelve elementos para detectar toques/clics (es el reemplazo moderno de `TouchableOpacity`). |
| `<Button>` | `<button>` | Un botón básico ya pre-estilizado con el look nativo de Android o iOS. |
| `<FlatList>` | Lista / Tabla | Renderizar listas largas de datos de forma eficiente (solo dibuja lo que se ve en pantalla). |
| `<Switch>` | `<input type="checkbox">` | Un interruptor de encendido/apagado nativo. |
| `<Modal>` | Ventana emergente | Mostrar contenido por encima de la pantalla actual. |