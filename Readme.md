# API Integration Internship Assignment

This project is a simple Node.js CLI application that fetches data from a public API, caches it locally, filters results, and shows detailed views.

## 1. API Used

Public API: **JSONPlaceholder**

Endpoints:

* `/posts`
* `/users`

These two endpoints provide the required dataset for listing and detailed views.

## 2. Features

### ✔ Fetches data from two endpoints

### ✔ Caches data locally (`cache.json`)

### ✔ CLI interface with commands

### ✔ Filtering options

### ✔ Detailed view by ID

### ✔ Proper error handling

---

## 3. Installation

```bash
# Clone repo (or download files)
cd your-folder

# Install dependencies
npm install
```

---

## 4. Running the CLI

### Show help

```bash
node index.js --help
```

### List posts

```bash
node index.js list
```

### Filter by user

```bash
node index.js list --user 1
```

### Filter by title text

```bash
node index.js list --title test
```

### Limit count

```bash
node index.js list --limit 5
```

### Detailed view by ID

```bash
node index.js show 10
```

### Refresh cache

```bash
node index.js refresh-cache
```

### Clear cache

```bash
node index.js clear-cache
```

---

## 5. Project Structure

```
project-folder/
│ index.js
│ api.js
│ cache.js
│ package.json
│ cache.json (auto created)
│ README.md
```

---

## 6. Error Handling

The app handles:

* Network failures
* Timeout errors
* Invalid API responses
* Missing or malformed fields
* Fallback to stale cache when online fetch fails

---

## 7. Assumptions

* JSONPlaceholder provides stable dummy data.
* Cache TTL is set to 5 minutes.
* CLI design kept simple as required for the assignment.

---
