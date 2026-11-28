/**
 * Candidate service – wraps all /candidate endpoints.
 */
import api from './api';

/** GET /candidate/candidate – returns { message, candidates } */
export const getCandidates = async () => {
  const response = await api.get('/candidate/candidate');
  return response.data.candidates; // array of candidate objects
};

/** POST /candidate/vote/:candidateID – vote for a candidate */
export const voteForCandidate = async (candidateID) => {
  const response = await api.post(`/candidate/vote/${candidateID}`);
  return response.data; // { message: 'Vote recorded successfully' }
};

/** GET /candidate/vote/count – returns sorted array of { name, party, count } */
export const getVoteCounts = async () => {
  const response = await api.get('/candidate/vote/count');
  return response.data; // array
};

/** POST /candidate/candidate – admin: add new candidate { name, party, age } */
export const addCandidate = async (candidateData) => {
  const response = await api.post('/candidate/candidate', candidateData);
  return response.data; // { message, candidate }
};

/** PUT /candidate/:candidateID – admin: update candidate */
export const updateCandidate = async (candidateID, candidateData) => {
  const response = await api.put(`/candidate/${candidateID}`, candidateData);
  return response.data; // { message, candidate }
};

/** DELETE /candidate/:candidateID – admin: delete candidate */
export const deleteCandidate = async (candidateID) => {
  const response = await api.delete(`/candidate/${candidateID}`);
  return response.data; // { message }
};
