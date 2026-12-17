# Tutorial de React-Native

## Crear una app 

```bash
$ npx create-expo-app@latest
$ cd $(PROYECTO-FOLDER)
$ npm run web # npm start

# Otra forma
$ npx create-expo-app mi-app-en-blanco --template blank
$ cd mi-app-en-blanco
$ npx expo install react-dom react-native-web @expo/metro-runtime
$ npx expo start  # npx expo start --web  # npm run web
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

Aquí tienes un resumen completo en formato **Markdown** que puedes copiar y guardar como tu guía de referencia rápida de React Native:

```markdown
# Guía Rápida de Componentes Principales en React Native

Todos estos componentes se importan desde `'react-native'`:

```javascript
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  Pressable,
  Button,
  FlatList,
  Switch,
  Modal,
} from 'react-native';

```

---

## 1. Tabla Resumen

| Componente | Equivalente Web | Prop principal / Evento | Uso principal |
| --- | --- | --- | --- |
| `<View>` | `<div>` | `style` | Contenedor para agrupar y ordenar elementos (layout). |
| `<Text>` | `<p>`, `<h1>`, `<span>` | `style` | Mostrar texto (**obligatorio** para cualquier texto). |
| `<Image>` | `<img>` | `source` | Mostrar imágenes locales (`require`) o de URL (`{ uri }`). |
| `<TextInput>` | `<input>` | `value`, `onChangeText` | Capturar texto o números del usuario. |
| `<ScrollView>` | `<div>` con scroll | `contentContainerStyle` | Contenedor desplazable para contenido largo. |
| `<Pressable>` | `<button>` / `<a>` | `onPress` | Área táctil personalizable para botones o tarjetas. |
| `<Button>` | `<button>` | `title`, `onPress` | Botón básico con estilo nativo predefinido. |
| `<FlatList>` | Lista / Tabla | `data`, `renderItem`, `keyExtractor` | Renderizar listas largas de forma eficiente. |
| `<Switch>` | `<input type="checkbox">` | `value`, `onValueChange` | Interruptor booleano (`true` / `false`). |
| `<Modal>` | Ventana emergente | `visible`, `transparent` | Mostrar una vista por encima de la pantalla actual. |

---

## 2. Cómo obtener valores y operar con ellos

En React Native, los componentes se controlan con `useState`:

```javascript
const [valor, setValor] = useState(valorInicial);

```

* **Texto (`<TextInput>`)**: siempre entrega un `string`. Usa `Number(texto)` o `parseFloat(texto)` para operar con números.
```jsx
<TextInput keyboardType="numeric" onChangeText="{(t)" value="{texto}"> setTexto(t)}
/>

```


* **Botones (`<Pressable>` / `<Button>`)**: usan `onPress` (en lugar de `onClick`). Pasa la función sin paréntesis o usando una función flecha.
```jsx
<Pressable onPress="{miFuncion}">
  <Text>Calcular</Text>
</Pressable>

```


* **Booleanos (`<Switch>`)**: `onValueChange` entrega directamente `true` o `false`.
```jsx
<Switch onValueChange="{setActivo}" value="{activo}"/>

```


* **Listas (`<FlatList>`)**: nunca uses `.push()`. Crea un nuevo arreglo:
* **Agregar:** `setLista(prev => [...prev, nuevoItem])`
* **Eliminar:** `setLista(prev => prev.filter(item => item.id !== id))`
* **Sumar:** `lista.reduce((acc, item) => acc + item.valor, 0)`


* **Ventanas (`<Modal>`)**: se abre y cierra cambiando un estado booleano en `visible={modalVisible}`.
* **Imágenes (`<Image>`)**: para URLs siempre define `width` y `height` en `style`.
```jsx
<Image 'https://...' 100 100, height: source="{{" style="{{" uri: width: }}/>

```



---

## 3. Reglas clave de sintaxis (JSX)

* **Mayúscula inicial**: todos los componentes empiezan con mayúscula (`<View>`, `<Text>`).
* **Comentarios**:
* Fuera del `return` (lógica JS / estilos): `//` o `/* ... */`
* Dentro del `return` (JSX): `{/* comentario */}`


* **Estilos**: se escriben en **camelCase** (`backgroundColor`, `fontSize`, `borderRadius`) en lugar de `background-color`.
* **Callbacks**: `onPress={funcion}` pasa la referencia; `onPress={funcion()}` la ejecuta de inmediato.

```

```