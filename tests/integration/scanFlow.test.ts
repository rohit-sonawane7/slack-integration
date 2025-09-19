import request from 'supertest';
import app from '../../src/app';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Scan Flow API', () => {
  beforeAll(() => {
    // mock OSV to return no vulns for quick run
    mockedAxios.post.mockResolvedValue({ data: { vulns: [] } });
  });

  it('GET /api/health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
