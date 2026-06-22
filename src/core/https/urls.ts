// here all urls related to https will be defined, such as api endpoints, etc. This file will be used to store all the urls related to https, such as api endpoints, etc. This will help us to manage all the urls in one place and make it easier to change the urls in the future if needed.

export const API_BASE_URL = "https://api.example.com"; // replace with your actual API base URL

export const ENDPOINTS = {
  GET_USER: `${API_BASE_URL}/user`,
  POST_LOGIN: `${API_BASE_URL}/login`,
  POST_REGISTER: `${API_BASE_URL}/register`,
  // add more endpoints as needed
};  