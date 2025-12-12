# API Integration Internship Assignment

This project is a small Express API application that fetches data from a public API, caches it locally, and exposes clean endpoints with filtering and detailed views.

---

## Overview
The app fetches data from **JSONPlaceholder** and stores a cached copy in memory for faster responses. It provides routes to list items, filter them, view detailed information, and manually refresh the cache.

---

## 1. Public API Used
**JSONPlaceholder API**

Endpoints used:
- `https://jsonplaceholder.typicode.com/posts`
- `https://jsonplaceholder.typicode.com/users`

These two endpoints cover listing, filtering, joining user data, and fetching detailed items.

---

## 2. Features
### ✔ Fetches data from two public API endpoints
### ✔ Caches API results in memory for faster responses
### ✔ Clean Express API routes
### ✔ Filtering options (userId, search keyword, limit)
### ✔ Detailed view by item ID
### ✔ Cache refresh endpoint
### ✔ Full error handling for:
- Network failures
- Timeouts
- Invalid JSON
- Missing fields
- Stale cache fallback

---

## 3. Setup Instructions

### Step 1: Clone the repository
```bash
git clone https://github.com/Aman235-code/public-api-express-demo.git
cd public-api-express-demo
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Start the server
```bash
npm start
```
Server runs at:
```
http://localhost:4000
```

---

## 4. API Endpoints

### **GET /posts** – List posts with optional filters
**Query filters:**
- `userId`
- `search` (keyword in title)
- `limit`

**Example request:**
```bash
curl "http://localhost:4000/posts?userId=1&search=lorem&limit=3"
```

**Sample output:**
```json
[
  {
    "userId": 1,
    "id": 4,
    "title": "eum et est occaecati",
    "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
  },
  {
    "userId": 1,
    "id": 6,
    "title": "dolorem eum magni eos aperiam quia",
    "body": "ut aspernatur corporis harum nihil quis provident sequi\nmollitia nobis aliquid molestiae\nperspiciatis et ea nemo ab reprehenderit accusantium quas\nvoluptate dolores velit et doloremque molestiae"
  },
  {
    "userId": 1,
    "id": 8,
    "title": "dolorem dolore est ipsam",
    "body": "dignissimos aperiam dolorem qui eum\nfacilis quibusdam animi sint suscipit qui sint possimus cum\nquaerat magni maiores excepturi\nipsam ut commodi dolor voluptatum modi aut vitae"
  }
]
```

---

### **GET /posts/:id** – Detailed post view
```bash
curl http://localhost:4000/posts/5
```

**Sample output:**
```json
{
  "userId": 1,
  "id": 5,
  "title": "nesciunt quas odio",
  "body": "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
  "author": "Leanne Graham"
}

```

---

### **POST /refresh** – Refresh API cache manually
```bash
curl -X POST http://localhost:4000/refresh
```

**Sample response:**
```json
{ "message": "Cache refreshed" }
```

---

### **GET /users** – List users 

**Example request:**
```bash
curl "http://localhost:4000/users"
```

**Sample output:**
```json
[
  {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
    "address": {
      "street": "Kulas Light",
      "suite": "Apt. 556",
      "city": "Gwenborough",
      "zipcode": "92998-3874",
      "geo": { "lat": "-37.3159", "lng": "81.1496" }
    },
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
      "name": "Romaguera-Crona",
      "catchPhrase": "Multi-layered client-server neural-net",
      "bs": "harness real-time e-markets"
    }
  },
  {
    "id": 2,
    "name": "Ervin Howell",
    "username": "Antonette",
    "email": "Shanna@melissa.tv",
    "address": {
      "street": "Victor Plains",
      "suite": "Suite 879",
      "city": "Wisokyburgh",
      "zipcode": "90566-7771",
      "geo": { "lat": "-43.9509", "lng": "-34.4618" }
    },
    "phone": "010-692-6593 x09125",
    "website": "anastasia.net",
    "company": {
      "name": "Deckow-Crist",
      "catchPhrase": "Proactive didactic contingency",
      "bs": "synergize scalable supply-chains"
    }
  },
  {
    "id": 3,
    "name": "Clementine Bauch",
    "username": "Samantha",
    "email": "Nathan@yesenia.net",
    "address": {
      "street": "Douglas Extension",
      "suite": "Suite 847",
      "city": "McKenziehaven",
      "zipcode": "59590-4157",
      "geo": { "lat": "-68.6102", "lng": "-47.0653" }
    },
    "phone": "1-463-123-4447",
    "website": "ramiro.info",
    "company": {
      "name": "Romaguera-Jacobson",
      "catchPhrase": "Face to face bifurcated interface",
      "bs": "e-enable strategic applications"
    }
  },
  {
    "id": 4,
    "name": "Patricia Lebsack",
    "username": "Karianne",
    "email": "Julianne.OConner@kory.org",
    "address": {
      "street": "Hoeger Mall",
      "suite": "Apt. 692",
      "city": "South Elvis",
      "zipcode": "53919-4257",
      "geo": { "lat": "29.4572", "lng": "-164.2990" }
    },
    "phone": "493-170-9623 x156",
    "website": "kale.biz",
    "company": {
      "name": "Robel-Corkery",
      "catchPhrase": "Multi-tiered zero tolerance productivity",
      "bs": "transition cutting-edge web services"
    }
  },
  {
    "id": 5,
    "name": "Chelsey Dietrich",
    "username": "Kamren",
    "email": "Lucio_Hettinger@annie.ca",
    "address": {
      "street": "Skiles Walks",
      "suite": "Suite 351",
      "city": "Roscoeview",
      "zipcode": "33263",
      "geo": { "lat": "-31.8129", "lng": "62.5342" }
    },
    "phone": "(254)954-1289",
    "website": "demarco.info",
    "company": {
      "name": "Keebler LLC",
      "catchPhrase": "User-centric fault-tolerant solution",
      "bs": "revolutionize end-to-end systems"
    }
  },
  {
    "id": 6,
    "name": "Mrs. Dennis Schulist",
    "username": "Leopoldo_Corkery",
    "email": "Karley_Dach@jasper.info",
    "address": {
      "street": "Norberto Crossing",
      "suite": "Apt. 950",
      "city": "South Christy",
      "zipcode": "23505-1337",
      "geo": { "lat": "-71.4197", "lng": "71.7478" }
    },
    "phone": "1-477-935-8478 x6430",
    "website": "ola.org",
    "company": {
      "name": "Considine-Lockman",
      "catchPhrase": "Synchronised bottom-line interface",
      "bs": "e-enable innovative applications"
    }
  },
  {
    "id": 7,
    "name": "Kurtis Weissnat",
    "username": "Elwyn.Skiles",
    "email": "Telly.Hoeger@billy.biz",
    "address": {
      "street": "Rex Trail",
      "suite": "Suite 280",
      "city": "Howemouth",
      "zipcode": "58804-1099",
      "geo": { "lat": "24.8918", "lng": "21.8984" }
    },
    "phone": "210.067.6132",
    "website": "elvis.io",
    "company": {
      "name": "Johns Group",
      "catchPhrase": "Configurable multimedia task-force",
      "bs": "generate enterprise e-tailers"
    }
  },
  {
    "id": 8,
    "name": "Nicholas Runolfsdottir V",
    "username": "Maxime_Nienow",
    "email": "Sherwood@rosamond.me",
    "address": {
      "street": "Ellsworth Summit",
      "suite": "Suite 729",
      "city": "Aliyaview",
      "zipcode": "45169",
      "geo": { "lat": "-14.3990", "lng": "-120.7677" }
    },
    "phone": "586.493.6943 x140",
    "website": "jacynthe.com",
    "company": {
      "name": "Abernathy Group",
      "catchPhrase": "Implemented secondary concept",
      "bs": "e-enable extensible e-tailers"
    }
  },
  {
    "id": 9,
    "name": "Glenna Reichert",
    "username": "Delphine",
    "email": "Chaim_McDermott@dana.io",
    "address": {
      "street": "Dayna Park",
      "suite": "Suite 449",
      "city": "Bartholomebury",
      "zipcode": "76495-3109",
      "geo": { "lat": "24.6463", "lng": "-168.8889" }
    },
    "phone": "(775)976-6794 x41206",
    "website": "conrad.com",
    "company": {
      "name": "Yost and Sons",
      "catchPhrase": "Switchable contextually-based project",
      "bs": "aggregate real-time technologies"
    }
  },
  {
    "id": 10,
    "name": "Clementina DuBuque",
    "username": "Moriah.Stanton",
    "email": "Rey.Padberg@karina.biz",
    "address": {
      "street": "Kattie Turnpike",
      "suite": "Suite 198",
      "city": "Lebsackbury",
      "zipcode": "31428-2261",
      "geo": { "lat": "-38.2386", "lng": "57.2232" }
    },
    "phone": "024-648-3804",
    "website": "ambrose.net",
    "company": {
      "name": "Hoeger LLC",
      "catchPhrase": "Centralized empowering task-force",
      "bs": "target end-to-end models"
    }
  }
]
```

---

### **GET /users/:id** – Detailed user view
```bash
curl http://localhost:4000/users/4
```

**Sample output:**
```json
{
  "id": 4,
  "name": "Patricia Lebsack",
  "username": "Karianne",
  "email": "Julianne.OConner@kory.org",
  "address": {
    "street": "Hoeger Mall",
    "suite": "Apt. 692",
    "city": "South Elvis",
    "zipcode": "53919-4257",
    "geo": { "lat": "29.4572", "lng": "-164.2990" }
  },
  "phone": "493-170-9623 x156",
  "website": "kale.biz",
  "company": {
    "name": "Robel-Corkery",
    "catchPhrase": "Multi-tiered zero tolerance productivity",
    "bs": "transition cutting-edge web services"
  }
}

```

---


## 5. Project Structure
```
project-folder/
│ server.js
| api.js
│ cache.js
│ package.json
│ README.md
```

---

## 6. Error Handling
The application gracefully handles:
- Failed API calls
- Slow or non-responsive servers
- Timeout errors
- Invalid JSON from API
- Missing fields in responses
- Auto fallback to previous cache

---

## 7. Sample Output

### List posts (browser preview)
```
http://localhost:4000/posts
```
Shows an array of post objects with user details.

### Post details
```
http://localhost:4000/posts/10
```
Returns full detail for post ID 10.

---

## 8. Notes / Assumptions
- Cache auto-loads on server start.
- JSONPlaceholder is stable and always available.
- Kept simple as required for internship task.

---

## 9. Author
GitHub: **Aman235-code**
Thanks for watching
