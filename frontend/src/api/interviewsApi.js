import client from './axiosClient';

export const getInterviews = (params) => client.get('/interviews', { params });
export const getInterview = (id) => client.get(`/interviews/${id}`);
export const createInterview = (data) => client.post('/interviews', data);
export const updateInterview = (id, data) => client.put(`/interviews/${id}`, data);
export const deleteInterview = (id) => client.delete(`/interviews/${id}`);
