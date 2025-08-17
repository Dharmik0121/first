import CryptoJS from "crypto-js";

const SECRET_KEY = "mysecretkey"; // in production use process.env.SECRET_KEY

export const encryptText = (text) =>
  CryptoJS.AES.encrypt(text, SECRET_KEY).toString();

export const decryptText = (cipher) =>
  CryptoJS.AES.decrypt(cipher, SECRET_KEY).toString(CryptoJS.enc.Utf8);
