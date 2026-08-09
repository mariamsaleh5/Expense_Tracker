import api from "./axios";

export const registerFace = async (imageUri: string) => {
  const formData = new FormData();

  formData.append("image", {
    uri: imageUri,
    type: "image/jpeg",
    name: "face.jpg",
  } as any);

  const response = await api.post(
    "/face/register",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};
export const verifyFace = async (imageUri: string) => {
  const formData = new FormData();

  formData.append("image", {
    uri: imageUri,
    type: "image/jpeg",
    name: "face.jpg",
  } as any);

  const response = await api.post(
    "/face/verify",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};