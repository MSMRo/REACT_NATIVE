# Tutorial of how to use ReactJS

## 1\. Create the ProjectMake sure you have Node.js installed, then open your terminal (or VS Code terminal) and run:   



```bash

$ npx create vite@latest my-app -- --template react-ts

```



(If you prefer TypeScript instead of JavaScript, change react to react-ts.)

## 2. Install Dependencies & Start the ServerNavigate into your new project folder, install the packages, and launch the local dev server:   
```Bash
cd my-app
npm install
npm run dev
```
The terminal will display a local URL—usually http://localhost:5173. Open it in your browser, and any edits you save will update immediately (Hot Module Replacement).(To stop the server later, press Ctrl + C in the terminal.)

## 3. Write "Hello World"

Open src/App.jsx (or src/App.tsx if you chose TypeScript), replace its contents with the following, and save:

```JavaScript
export default function App() {
  return (
    <div>
      <h1>Hello, World!</h1>
      <p>My first React.js web app is running.</p>
    </div>
  );
}
```