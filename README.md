# Task Manager DevOps API

This project is a simple Task Manager API built using Node.js and Express.js. It was created for the SIT753 High Distinction task to demonstrate a Jenkins DevOps pipeline.

## Features

- View all tasks
- View task by ID
- Create a task
- Update a task
- Delete a task
- Health check endpoint

## Technologies Used

- Node.js
- Express.js
- Jest
- Supertest
- Docker
- Jenkins
- SonarQube
- Trivy

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API status |
| GET | /health | Health check |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get task by ID |
| POST | /tasks | Create task |
| PUT | /tasks/:id | Update task |
| DELETE | /tasks/:id | Delete task |

## Run Locally

```bash
npm install
npm start
```

The application runs on:

```text
http://localhost:3000
```

## Run Tests

```bash
npm test
```

## Build Check

```bash
npm run build
```

## Docker Build

```bash
docker build -t task-manager-devops:latest .
```

## Docker Run

```bash
docker run -d --name task-manager-devops-container -p 3000:3000 task-manager-devops:latest
```

## Jenkins Pipeline Stages

The Jenkins pipeline includes the following stages:

1. Build
2. Test
3. Code Quality
4. Security
5. Deploy
6. Release
7. Monitoring

## Monitoring

The monitoring stage checks the health endpoint:

```text
http://localhost:3000/health
```