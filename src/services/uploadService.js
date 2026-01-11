import axios from "axios";

const API_URL = "http://localhost:8000/upload";

export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append("image", file);

  return axios.post(API_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export default uploadImage;