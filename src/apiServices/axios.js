import axios from 'axios';

// API CONSTANTS
const BASE_URL = import.meta.env.VITE_API_URL;
const REQUEST = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// RESPONSE INTERCEPTOR - TRANSFORM API RESPONSE
REQUEST.interceptors.response.use(
  (response) => {
    /*
    API RETURNS:
    {
      success: true,
      data: { ... }  ← Actual data
    }

    - AXIOS WRAPS IT AS:
    response.data = { success, data: {...} }

    - WE WANT:
    response.data = actual data object
    */

    const apiResponse = response.data;

    // FLATTEN: Make response.data = actual resource object
    if (apiResponse?.data !== undefined) {
      response.data = apiResponse.data;
    }

    return response;
  },
  (error) => {
    // ERROR HANDLING
    console.error('API Error:', error.message);

    if (error.response?.status === 500) {
      console.error('❌ Server error');
    }

    return Promise.reject(error);
  },
);

export default REQUEST;
