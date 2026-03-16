# 😂 Jokes REST API

A **Node.js + Express** REST API that serves a collection of 100 jokes across multiple categories. Supports full **CRUD operations** — create, read, update, and delete jokes — with a master key protected route to wipe the entire collection. Built with ES Modules and secured using `dotenv`.

> ⚠️ **No frontend included.** This is a pure backend API. Use an API client like [Postman](https://www.postman.com/downloads/) or [Insomnia](https://insomnia.rest/download) to interact with the endpoints.

---

## 🚀 Features

- Get a **random joke**
- Get a joke **by ID**
- **Filter jokes** by category/type
- **Add** a new joke
- **Fully replace** a joke (PUT)
- **Partially update** a joke (PATCH)
- **Delete** a joke by ID
- **Delete all** jokes (master key protected)

---

## 🛠️ Tech Stack

| Layer          | Technology                   |
| -------------- | ---------------------------- |
| Runtime        | Node.js (ES Modules)         |
| Framework      | Express.js                   |
| Env Management | dotenv                       |
| Data           | In-memory array (`jokes.js`) |

---

## 📁 Project Structure

```
├── index.js        # Express server — all routes & logic
├── jokes.js        # In-memory jokes data (100 jokes)
├── .env            # Environment variables (never commit this)
├── .gitignore      # Excludes .env from git
└── package.json
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/ashokml1729/DIY-API.git
cd your-repo-name
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your `.env` file

Create a `.env` file in the root of the project:

```bash
touch .env
```

Add your master key:

```env
Master_Key=your_master_key_here
```

> The master key is a secret password that protects the `DELETE /all` route. Choose any strong random string.

### 4. Start the server

```bash
node index.js
```

### 5. Server running at

```
http://localhost:3000
```

---

## 🧪 Testing the API with Postman

Since this project has no frontend, all endpoints must be tested using an API client.

**Recommended:** [Postman](https://www.postman.com/downloads/) _(free)_

### Postman Setup

1. Download and install [Postman](https://www.postman.com/downloads/)
2. Start the server locally (`node index.js`)
3. In Postman, create a new request
4. Set the base URL to `http://localhost:3000`
5. Choose the HTTP method (GET / POST / PUT / PATCH / DELETE)
6. For `POST`, `PUT`, and `PATCH` requests:
   - Go to the **Body** tab
   - Select **`x-www-form-urlencoded`**
   - Add the fields `text` and/or `type` as key-value pairs
7. Hit **Send**

### Quick Postman Examples

| Action           | Method | URL                                             | Body             |
| ---------------- | ------ | ----------------------------------------------- | ---------------- |
| Get random joke  | GET    | `http://localhost:3000/random`                  | —                |
| Get joke by ID   | GET    | `http://localhost:3000/jokes/1`                 | —                |
| Filter by type   | GET    | `http://localhost:3000/filter?type=Math`        | —                |
| Add a joke       | POST   | `http://localhost:3000/jokes`                   | `text`, `type`   |
| Replace a joke   | PUT    | `http://localhost:3000/jokes/1`                 | `text`, `type`   |
| Update a joke    | PATCH  | `http://localhost:3000/jokes/1`                 | `text` or `type` |
| Delete a joke    | DELETE | `http://localhost:3000/jokes/1`                 | —                |
| Delete all jokes | DELETE | `http://localhost:3000/all?key=YOUR_MASTER_KEY` | —                |

---

## 🌐 API Endpoints

### `GET /random`

Returns a single random joke.

```json
// Response
{
  "id": 42,
  "jokeText": "Why do bees have sticky hair? Because they use honeycombs.",
  "jokeType": "Puns"
}
```

---

### `GET /jokes/:id`

Returns a joke by its ID.

```
GET /jokes/1
```

```json
{
  "id": 1,
  "jokeText": "Why did the bicycle fall over? Because it was two-tired.",
  "jokeType": "Puns"
}
```

---

### `GET /filter?type=`

Returns all jokes matching the given type/category.

```
GET /filter?type=Math
```

```json
[
  { "id": 8, "jokeText": "...", "jokeType": "Math" },
  { "id": 21, "jokeText": "...", "jokeType": "Math" }
]
```

**Available joke types:**

| Type       | Description               |
| ---------- | ------------------------- |
| `Puns`     | Classic wordplay puns     |
| `Wordplay` | Clever word-based jokes   |
| `Math`     | Math & number jokes       |
| `Science`  | Science-themed jokes      |
| `Food`     | Food & drink jokes        |
| `Sports`   | Sports jokes              |
| `Movies`   | Movie & pop culture jokes |

---

### `POST /jokes`

Adds a new joke to the collection.

**Request body** (`application/x-www-form-urlencoded`):

| Field  | Type   | Description       |
| ------ | ------ | ----------------- |
| `text` | string | The joke text     |
| `type` | string | The joke category |

```json
// Response
{
  "id": 101,
  "jokeText": "Your new joke here.",
  "jokeType": "Puns"
}
```

---

### `PUT /jokes/:id`

Fully replaces a joke by ID. Both `text` and `type` are required.

```
PUT /jokes/1
```

**Request body** (`application/x-www-form-urlencoded`):

| Field  | Type   | Required |
| ------ | ------ | -------- |
| `text` | string | ✅ Yes   |
| `type` | string | ✅ Yes   |

---

### `PATCH /jokes/:id`

Partially updates a joke by ID. Only provide the fields you want to change.

```
PATCH /jokes/1
```

**Request body** (`application/x-www-form-urlencoded`):

| Field  | Type   | Required    |
| ------ | ------ | ----------- |
| `text` | string | ❌ Optional |
| `type` | string | ❌ Optional |

---

### `DELETE /jokes/:id`

Deletes a joke by its ID.

```
DELETE /jokes/5
```

```json
// 404 if not found
{ "error": "Joke with id: 5 not found. No jokes were deleted." }
```

---

### `DELETE /all?key=`

⚠️ **Deletes the entire jokes collection.** Requires the master key.

```
DELETE /all?key=your_master_key_here
```

```json
// 200 OK — all jokes deleted
// 404 if wrong key
{ "error": "You are not authorised to perform this action." }
```

> The master key is stored in your `.env` file as `Master_Key`.

---

## 🔒 Security

- The `Master_Key` is stored in `.env` and loaded via `dotenv` — never hardcoded in source
- `.env` is listed in `.gitignore` to prevent accidental exposure on GitHub
- All other endpoints are open (no auth) — suitable for learning/demo purposes

---

## 📦 Dependencies

```json
"express" : "^4.x",
"dotenv"  : "^16.x"
```

Install with:

```bash
npm install express dotenv
```

---

## 📝 License

This project is open-source and free to use for learning purposes.
