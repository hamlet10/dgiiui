import axios from "axios";

const baseUrl = "http://localhost:5086/api/Contributor";


const getAll = async () => {
  const res = await axios.get(baseUrl + "/get");
  return  res.data
  
};

const getById = async (id) => {
  const res = await axios.get(baseUrl + `/GetByCedulaRNC/${id}`);
   return res.data
};

const create = (newObject) => {
  const request = axios.post(baseUrl, newObject, {
    headers:{'Content-Type': 'application/json',  'Accept': 'application/json',}
  });
  return request.then((response) => response.data);
};

const update = (id, newObject) => {
  return axios.put(`${baseUrl}/${id}`, newObject, {
    headers: { "Content-Type": "application/json" },
  });
};

const remove = (id) => {
  return axios.delete(`${baseUrl}/${id}`);
};

export default {
  getAll,
  getById,
  create,
  update,
  remove,
};
