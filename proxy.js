// netlify/edge-functions/proxy.js
// Runs on Netlify's Edge network — no cold starts, ultra fast
// Proxies requests to Västtrafik API, adding CORS headers

export default async (request, context) => {
  const VASTTRAFIK_URL = 'https://www.vasttrafik.se/api/trafficsituations/all';

  // Only allow GET
  if (request.method !== 'GET') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const response = await fetch(VASTTRAFIK_URL, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'VasttrafikDelayMonitor/1.0',
      },
    });

    const data = await response.text();

    return new Response(data, {
      status: response.status,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
        'Cache-Control': 'public, max-age=60', // cache 1 min at edge
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 502,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }
};

export const config = { path: '/api/proxy' };
