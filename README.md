Microservices Gateway Assignment

This is a simple microservices setup using Node.js and Express. It has two parts:
1. Gateway Service (Port 3000)
2. Business Service (Port 3001) - uses SQLite for storing tasks.

How it works
- When the Business service starts up, it automatically registers its routes (/login, /tasks) with the Gateway by making a POST request.
- The Gateway acts as a proxy. If a route is registered, it forwards the request to the Business service.
- The Gateway also handles JWT auth. It blocks requests without a valid token (401/403) and returns a 404 if you try to hit a route that hasn't been registered.
- The Business service handles the actual database stuff (SQLite CRUD operations).

How to run it

You'll need two terminals open.

Terminal 1 (Gateway):
```bash
cd gateway-service
npm install
npm start
```

Terminal 2 (Business):
```bash
cd business-service
npm install
npm start
```
You should see "Route registration successful" in the logs.

Testing

I included a tests.http file so you can easily test everything using the REST Client extension in VS Code.

To test the flow:
1. Run the POST /login request first. This gets a token and automatically saves it as a variable.
2. Run the GET /tasks request. It will use the token and return the data from SQLite.
3. Run the "Unauthenticated Request" to verify the gateway blocks it (returns 401).
4. Run the "Non-registered Route" request to verify the gateway returns a 404.

There are also some extra routes at the bottom of tests.http if you want to test creating, updating, or deleting tasks.
