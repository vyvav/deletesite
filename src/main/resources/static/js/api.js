// =========================================
// API helper: all requests to your backend go through here.
// The backend is this same Spring Boot app, so paths are relative.
// =========================================

const API_URL = '/api';

async function apiGet(path) {
    const response = await fetch(API_URL + path);
    if (!response.ok) {
        throw new Error('GET ' + path + ' failed: ' + response.status);
    }
    return response.json();
}

async function apiPost(path, data) {
    const response = await fetch(API_URL + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error('POST ' + path + ' failed: ' + response.status);
    }
    return response.json();
}
