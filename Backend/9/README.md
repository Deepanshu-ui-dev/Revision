# Books API learning project

This project has an Express/MongoDB backend and a small React frontend.

## Run it

1. Make sure `Backend/9/.env` contains a working `MONGO_URI`.
2. In one terminal, start the backend:

   ```powershell
   cd Backend/9
   npm install
   npm start
   ```

3. In a second terminal, start the React app:

   ```powershell
   cd Backend/9/frontend
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Follow the data

- React keeps the form values in state.
- On submit, `fetch` serializes the form as JSON and sends `POST /api/books`.
- Vite proxies `/api` requests to the Express server on port 3000.
- Express's `express.json()` middleware parses the request into `req.body`.
- The controller uses the Book model to save or read MongoDB data.
- The controller responds with JSON; React checks the response and refreshes the list.

The app also demonstrates `GET`, `PUT`, and `DELETE` requests. The author field
is sent as `Bookauthor: { name: "..." }`, matching the Mongoose model.
