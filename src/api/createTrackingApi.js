import apiClient from './apiClient';

export function createTrackingApi(endpoint) {
  return {
    create: (payload) =>
      apiClient.request(`/${endpoint}`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    getRecent: () => apiClient.request(`/${endpoint}/recent`),
  };
}
