import axios from "axios";

const BASE_URL = "http://localhost:9080/api/order";

export const getOrders = () => axios.get(BASE_URL);

export const createOrder = (data) =>
  axios.post(BASE_URL, data);

export const updateStatus = (id, status) =>
  axios.put(`${BASE_URL}/${id}/status`, null, {
    params: { status },
  });

export const getDashboard = () =>
  axios.get(`${BASE_URL}/dashboard`);