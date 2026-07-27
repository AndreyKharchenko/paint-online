import axios from "axios";

export const api = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL,
});

export const WEBSOCKET_BASE_URL = process.env.REACT_APP_WEBSOCKET_BASE_URL ?? "";