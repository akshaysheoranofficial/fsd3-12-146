<<<<<<< HEAD
# Express
Fast, unopinionated, minimalist and framework for Node.js

## Steps
1. Create project folder (lab5)
2. Create 2 folders {frontend, backend} in root (lab5)
3. Open terminal and reach to backend.
4. Type "npm init -y"
5. Install nodemon "npm i nodemon -D"
6. Install express "npm i express"
7. Update backend/package.json
    - Change type 'type: "module"'
    - Change script 
        ```
        script: {
            "start": "node app.js",
            "dev": "nodemon prg1.js"
        }
        ```
8. Add "lab5/backend/node_modules" to git.ignore
9. Create "prg1.js" in backend.
10. Write the script below to start express server
    ```
    import express from 'express';
    const app = express();
    const PORT = 3000;

    app.get("/", (req,res) => {
        res.send("Hello from prg1");
    })

    app.listen(PORT, () => console.log(`prg1 is running on port ${PORT}`));
    ```
11. In express we can add any static html pages with the help of express.static link
12. express supports middleware, when we have to execute some functions before server execution then we use middleware. App.use always appply insert any middleware.
=======
# Express.js Setup

## 1. Create Project Folders

Create two folders:

```text
project
  backend
  frontend
```

## 2. Setup Backend

Open the backend folder:

```bash
cd backend
```

Initialize Node.js:

```bash
npm init -y
```

Install Nodemon:

```bash
npm i nodemon -D
```

Install Express:

```bash
npm i express
```

## 3. Configure package.json

Add:

```json
"type": "module"
```

Change the scripts:

```json
"scripts": {
  "start": "node app.js",
  "dev": "nodemon app.js"
}
```

## 4. Create app.js

Create an `app.js` file and write:

```javascript
import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Hello World");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
```

## 5. Run the Server

For development:

```bash
npm run dev
```

For normal mode:

```bash
npm start
```

## 6. Open in Browser

Open:

```text
http://localhost:3000
```

You should see:

```text
Hello World
```

## What We Learned

We learned how to:

1. Create a Node.js project
2. Install Express
3. Install Nodemon
4. Create an Express server
5. Create a GET route
6. Run the server on a port
7. Open the server in a browser
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
