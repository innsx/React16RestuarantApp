import axios from "axios";

const BASE_URL = "http://localhost:29059/api/";

//defining and organizing constant called ENDPOINTS with variables & thier string values
export const ENDPOINTS = {
  CUSTOMERS: "Customers",
  FOODITEMS: "FoodItems",
  ORDERS: "Orders",
};

export const CreateAPIEndpoint = (endpoint) => {
  let url = BASE_URL + endpoint + "/";

  return {
    //defines JavaScript arrow functions: that executes these asynchronous HTTP GET/POST/PUT/DELETE requests to a specified url using the Axios library
    fetchAll: () => axios.get(url),
    fetchById: (id) => axios.get(url + id),
    create: (newRecord) => axios.post(url, newRecord),
    update: (id, updatedRecord) => axios.put(url + id, updatedRecord),
    delete: (id) => axios.delete(url + id),
  };
};
