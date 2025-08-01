import { test, expect, request } from '@playwright/test';

test.describe('Retry Logic - /projects API', () => {
  let apiContext;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: 'http://localhost:8080', // Your mock server
    });
  });

  test('should retry and eventually succeed with 200', async () => {
    const maxRetries = 3;
    let response;
    let attempt = 0;

    while (attempt < maxRetries) {
      attempt++;
      response = await apiContext.get('/calm-projects/v1/projects');
      console.log(`Attempt ${attempt}: status ${response.status()}`);

      if (response.status() === 200) break;
    }

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('endpoint', 'projects');
  });
});
