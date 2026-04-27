import client from './axiosClient';

export const getCandidates = (params) => client.get('/candidates', { params });
export const getCandidate = (id) => client.get(`/candidates/${id}`);
export const createCandidate = (data) => client.post('/candidates', data);
export const updateCandidate = (id, data) => client.put(`/candidates/${id}`, data);
export const deleteCandidate = (id) => client.delete(`/candidates/${id}`);
