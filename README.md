# Mini Message Board

A simple CRUD app built with Node.js, Express, and MongoDB. Users can post, view, update, and delete messages through a browser UI or directly via the API.

---

## How the Server Works

### Entry Point — `server.js`

When you run `node server.js` (or `npm start`), Node.js executes this file. Here's what happens step by step:

```js
const app = express();
```

This creates an Express application instance. Think of it as a blank HTTP server you can configure.

```js
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
```

These are **middleware** functions. Middleware runs on every incoming request before it reaches your route handler. These two parse the request body so you can read `req.body` in your controllers — one handles JSON payloads, the other handles HTML form submissions.

```js
app.use(express.static(path.join(__dirname, "public")));
```

This tells Express to serve any file inside the `public/` folder as a static asset. So when the browser requests `/js/main.js`, Express looks for `public/js/main.js` and sends it back with the correct MIME type. Without this, the server would return the HTML fallback for every unknown path.

```js
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
```

This registers a **route handler** for `GET /`. When a browser visits `http://localhost:PORT/`, Express calls this function and sends back `index.html`. `req` is the incoming request object, `res` is the response object you use to send data back.

```js
app.use("/api/messages", router);
```

This mounts the messages router at `/api/messages`. Any request starting with that path gets forwarded to `routes/messages.js`.

```js
app.listen(Port, () => console.log(`Server running on Port : ${Port}`));
```

This binds the server to a port and starts listening for incoming HTTP connections. The callback fires once the server is ready.

---

## Project Structure

```
├── server.js               # App entry point, middleware, route mounting
├── routes/
│   └── messages.js         # Route definitions (GET, POST, PUT, DELETE)
├── controller/
│   └── messageController.js # Business logic for each route
├── models/
│   └── Message.js          # Mongoose schema/model
├── config/
│   └── db.js               # MongoDB connection
├── public/
│   ├── index.html          # Main page — view messages
│   ├── messageForm.html    # Form page — post a message
│   └── js/
│       └── main.js         # Frontend JS for fetching messages
└── .env                    # Environment variables (PORT, MONGO_URI)
```

---

## API Endpoints

| Method | Path                | Description          |
| ------ | ------------------- | -------------------- |
| GET    | `/api/messages`     | Fetch all messages   |
| POST   | `/api/messages`     | Create a new message |
| PUT    | `/api/messages/:id` | Update a message     |
| DELETE | `/api/messages/:id` | Delete a message     |

### POST body (JSON)

```json
{
  "user": "Alice",
  "text": "Hello world"
}
```

`user` is optional and defaults to `"Anonymous"`. `text` is required.

---

## How the Frontend Talks to the Server

The browser never navigates away from the page. Instead, JavaScript uses the **Fetch API** to make HTTP requests in the background and update the DOM with the response — this pattern is called AJAX.

```js
const res = await fetch("/api/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ user, text }),
});
const data = await res.json();
```

The server receives this, parses the body via the `express.json()` middleware, and passes it to the controller.

---

## Running the App

1. Copy `.env.example` to `.env` and fill in your values:

   ```
   PORT=8000
   MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/dbname
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open `http://localhost:8000` in your browser.

---

## Things to Improve

### Security

- **Input sanitization** — strip or escape HTML from `user` and `text` fields to prevent XSS attacks. Look into the `sanitize-html` or `DOMPurify` packages.
- **Rate limiting** — the POST endpoint has no rate limit, so anyone can spam messages. Add `express-rate-limit` to throttle requests per IP.
- **Helmet** — add the `helmet` middleware to set secure HTTP headers with one line: `app.use(helmet())`.
- **CORS** — if you ever separate the frontend from the backend, you'll need to configure `cors` middleware to control which origins can call your API.

### Code Quality

- **Unused imports** — `dirname` from `path` and the `url` import in `server.js` are never used. Clean those up.
- **Error handling middleware** — right now each controller has its own try/catch. A centralized error handler (`app.use((err, req, res, next) => {...})`) would reduce repetition.
- **Environment validation** — if `PORT` or `MONGO_URI` is missing from `.env`, the app fails silently or with a confusing error. Validate required env vars on startup.

### Features

- **Pagination** — `Message.find()` returns everything. Add `limit` and `skip` to avoid loading thousands of messages at once.
- **Authentication** — right now anyone can post as any username. Even a simple session or JWT setup would prevent impersonation.
- **Timestamps display** — MongoDB's `createdAt` (if you add `{ timestamps: true }` to your schema) is more reliable than a manually set `added` field.

### Architecture

- **Separate config validation** — move all `process.env` reads into a single `config.js` file so the rest of the app imports from one place.
- **Use `__dirname` consistently** — since you're using ES Modules (`import`/`export`), `__dirname` isn't available natively. The current workaround with `fileURLToPath` is correct, but worth understanding why it's needed (ES Modules don't expose `__dirname` like CommonJS does).
