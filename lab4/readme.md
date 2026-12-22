# NPM Project
1. goto project folder [by cd]
2. type ```npm init -y```
3. open package.json
4. update `type: module`
5. install nodemon `npm i nodemon -D`
6. update scripts in `package.json`

```json
{
  "start": "node prg7.js",
  "dev": "nodemon prg7.js",
  "test": "node --test"
}
```
7. Add `node_modules` to `.gitignore`.
8. Run `npm run dev` for development or `npm start` to start the server.
9. Run `npm test` to verify the user API.

## REST API
### Representational State Transfer (REST)
- majorly backend server return only data not html file.
- REST API uses (get, post, put, delete, patch) method to communicate.
- any browser can check only get method.
- for other type we use third party API Tester like postmna, thunder client, echo api, etc.

## Request Type: 
1. `GET /api/users` returns all users; `GET /api/users/101` returns one user.
2. `POST /api/users` creates a user. Send JSON with `name`, `mob`, and `email`.
3. `PUT /api/users/101` replaces the user's name, mobile number, and email.
4. `PATCH /api/users/101` updates only the supplied fields; at least one of
   `name`, `mob`, or `email` is required.
5. `DELETE /api/users/101` deletes that user.

The server listens on port `2000` by default. Set the `PORT` environment variable
to use a different port. Invalid request bodies return `400`; unknown users
return `404`. Requests that do not use a JSON content type return `415`.
Unsupported methods on known API routes return `405` with an `Allow` header.
JSON request bodies are limited to 1 MiB; larger bodies return `413`.
