const axios = require('axios')

const API_URL = 'https://jsonplaceholder.typicode.com'

describe('API tests', () => {
  test('GET /posts returns status 200', async () => {
    const response = await axios.get(`${API_URL}/posts`)
    expect(response.status).toBe(200)
  })

  test('GET /posts returns array', async () => {
    const response = await axios.get(`${API_URL}/posts`)
    expect(Array.isArray(response.data)).toBe(true)
  })

  test('GET /posts/1 returns post with id 1', async () => {
    const response = await axios.get(`${API_URL}/posts/1`)
    expect(response.data.id).toBe(1)
  })

  test('POST /posts creates post', async () => {
    const response = await axios.post(`${API_URL}/posts`, {
      title: 'Test title',
      body: 'Test body',
      userId: 1
    })

    expect(response.status).toBe(201)
  })

  test('DELETE /posts/1 returns status 200', async () => {
    const response = await axios.delete(`${API_URL}/posts/1`)
    expect(response.status).toBe(200)
  })
})