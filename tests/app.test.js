const request = require('supertest');
const app = require('../src/app');

describe('Task Manager API', () => {
  test('should return API running message', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe('Task Manager API is running');
  });

  test('should return health status', async () => {
    const response = await request(app).get('/health');

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('UP');
    expect(response.body.service).toBe('Task Manager API');
  });

  test('should return all tasks', async () => {
    const response = await request(app).get('/tasks');

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('should return one task by id', async () => {
    const response = await request(app).get('/tasks/1');

    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(1);
  });

  test('should create a new task', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({
        title: 'Write Jenkins report'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe('Write Jenkins report');
    expect(response.body.completed).toBe(false);
  });

  test('should not create task without title', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe('Task title is required');
  });

  test('should update a task', async () => {
    const response = await request(app)
      .put('/tasks/1')
      .send({
        completed: true
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.completed).toBe(true);
  });

  test('should delete a task', async () => {
    const response = await request(app).delete('/tasks/2');

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe('Task deleted successfully');
  });

  test('should return 404 for missing task', async () => {
    const response = await request(app).get('/tasks/999');

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe('Task not found');
  });
});