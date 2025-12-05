import { api } from "./axios";

export const createRFP = (data) => api.post("/rfp/create", data);

export const getRFPs = () => api.get("/rfp");

export const compareRFP = (id) => api.get(`/rfp/${id}/compare`);
