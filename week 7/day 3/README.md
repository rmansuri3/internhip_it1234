# Week 7 Day 3 — User Login & JWT Token Generation

This beginner project completes the PDF practical: create `POST /api/login`, generate a JWT after checking a bcrypt password hash, and test valid and invalid credentials.

## 1. Requirements

Install:
- Node.js (LTS version)
- VS Code
- MongoDB Community Server running locally OR a MongoDB Atlas connection
- Postman

Check Node and npm in the VS Code terminal:

```bash
node -v
npm -v
```

## 2. Open the project

Extract the ZIP. In VS Code choose **File → Open Folder** and select `week7_day3_jwt_login`.

Open Terminal → New Terminal. Make sure the terminal is inside the folder containing `package.json`.

## 3. Install packages

```bash
npm install
```

## 4. Configure environment variables

Copy `.env.example` and rename the copy to `.env` (the filename must be exactly `.env`, not `.env.txt`).

For local MongoDB, keep:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/week7_day3
JWT_SECRET=replace_this_with_a_long_random_secret_key
```

If using MongoDB Atlas, replace the `MONGO_URI` value with your own Atlas connection string. Do not share your real connection string or JWT secret.

For a real application, use a long, random secret and keep `.env` private. Never upload `.env` to GitHub.

## 5. Start MongoDB

If using MongoDB Community Server, ensure the MongoDB service is running. If using Atlas, ensure your database user and network access are configured and use the Atlas URI in `.env`.

## 6. Create a test user

The login route needs an existing user whose password is already hashed. The PDF does not provide a registration route, so this project includes a small helper script to create the sample user:

```bash
npm run seed
```

Expected terminal message: `Test user created successfully.`

Sample credentials:
- Email: `test@gmail.com`
- Password: `123456`

The helper hashes the password with bcrypt before saving it. It does not store the plain password.

If you see `Test user already exists`, you can continue.

## 7. Start the backend

```bash
npm run dev
```

Expected messages:

```text
MongoDB Connected
Server running at http://localhost:5000
```

Keep this terminal open while testing.

## 8. Test in Postman

Create a new request:
- Method: `POST`
- URL: `http://localhost:5000/api/login`
- Select **Body → raw → JSON**
- Enter:

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

Click **Send**.

Expected:
- Status: `200 OK`
- JSON includes `message: "Login successful"`, a JWT `token`, and user name/role.

The token will be different each time. Do not expect the placeholder token from the PDF literally.

## 9. Test failure cases

Wrong password:

```json
{
  "email": "test@gmail.com",
  "password": "wrong123"
}
```

Expected: `401 Unauthorized`, `Invalid email or password`.

Wrong email:

```json
{
  "email": "wrong@gmail.com",
  "password": "123456"
}
```

Expected: `401 Unauthorized`, `Invalid email or password`.

Empty fields:

```json
{
  "email": "",
  "password": ""
}
```

Expected: `400 Bad Request`, `Email and password are required`.

## 10. Folder structure

```text
week7_day3_jwt_login/
├── controllers/
│   └── authController.js
├── models/
│   └── User.js
├── routes/
│   └── authRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── seedUser.js
├── server.js
└── README.md
```

## 11. Common errors

**`npm` is not recognized:** Install Node.js LTS, close and reopen VS Code, then check `node -v` and `npm -v`.

**`Cannot find module`:** Run `npm install` from the folder containing `package.json`.

**MongoDB connection refused:** Start the local MongoDB service, or check your Atlas URI, database user, and network access.

**`JWT_SECRET is missing`:** Confirm `.env` exists in the project root and contains `JWT_SECRET=...`. Restart the server after changing `.env`.

**`Invalid email or password` for the sample account:** Run `npm run seed` and check that it says the user was created or already exists. Confirm the server and seed script use the same `MONGO_URI`.

**Port 5000 already in use:** Change `PORT=5001` in `.env`, restart the server, and test `http://localhost:5001/api/login`.

## 12. GitHub submission

Before uploading:
- Keep `.env` out of GitHub.
- Keep `node_modules` out of GitHub.
- Upload `.env.example` so others know which variables are required.

```bash
git init
git add .
git commit -m "Complete Week 7 Day 3 JWT login authentication"
```

## What the code does

- `models/User.js`: defines the MongoDB user structure.
- `controllers/authController.js`: validates credentials, compares the bcrypt hash, signs the JWT, and returns the response.
- `routes/authRoutes.js`: connects `/login` to the controller.
- `server.js`: loads environment variables, parses JSON, connects MongoDB, and starts Express.
- `seedUser.js`: creates one test account with a hashed password so the login practical can be tested.
