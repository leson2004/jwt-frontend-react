import axios from "axios";
import { toast } from 'react-toastify';
// Set config defaults when creating the instance
const instance = axios.create({
  baseURL: 'http://localhost:3001'
});
instance.defaults.withCredentials=true;
// Alter defaults after instance has been created
instance.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('jwt')}`;
// Add a request interceptor
instance.interceptors.request.use(function (config) {
    // Do something before request is sent
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  });

// Add a response interceptor
instance.interceptors.response.use(function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response.data;// trước khi response trả về sẽ lấy mình response.data
  }, function (error) {
    console.log('error',error.response ,'status', error.response.status);
    const status = error && error.response && error.response.status || 500;
    // we can handle global errors here
    switch (status) {
      // authentication (token related issues)
      case 401: {
        toast.error('fail. login ');
        // return Promise.reject(error);
         return error.response.data; 
      }
      // forbidden (permission related issues)
      case 403: {
        toast.error('You dont have permission access  ');
       return Promise.reject(error);
      //  return error.response.data;  
      }

      // bad request
      case 400: {
        return Promise.reject(error);
        //return error.response.data;
      }

      // not found
      case 404: {
        return Promise.reject(error);
        // return error.response.data;
      }

      // conflict
      case 409: {
       return Promise.reject(error);
      //  return error.response.data;
      }

      // unprocessable
      case 422: {
       return Promise.reject(error);
      //  return error.response.data;
      }

      // generic api error (server related) unexpected
      default: {
        toast.error('Something went wrong');
        return Promise.reject(error);
      }
    }
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    //return Promise.resolve(null);
  });
export default instance;