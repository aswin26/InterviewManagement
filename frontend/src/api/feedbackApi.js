import client from './axiosClient';

export const getFeedbackList = (params) => client.get('/feedback', { params });
export const getFeedback = (id) => client.get(`/feedback/${id}`);
export const createFeedback = (data) => client.post('/feedback', data);
export const updateFeedback = (id, data) => client.put(`/feedback/${id}`, data);
export const deleteFeedback = (id) => client.delete(`/feedback/${id}`);
