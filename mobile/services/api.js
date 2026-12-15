
import axios from 'axios';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

export const BASE_URL =
    Platform.OS === 'web'
        ? 'http://localhost:3000'
        : 'http://192.168.20.128:3000';

const TOKEN_KEY = 'ocean_access_token';

let webToken = null;

export async function saveToken(token) {
    if (Platform.OS === 'web') {
        webToken = token;
    } else {
        await SecureStore.setItemAsync(TOKEN_KEY, token);
    }
}

export async function getToken() {
    if (Platform.OS === 'web') {
        return webToken;
    }

    return await SecureStore.getItemAsync(TOKEN_KEY);
}

export async function removeToken() {
    if (Platform.OS === 'web') {
        webToken = null;
    } else {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
    }
}

const api = axios.create({
    baseURL: BASE_URL + '/api',
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json'
    }
});

api.interceptors.request.use(async config => {
    const token = await getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export function errorMessage(error) {
    console.log('API Error:', error.message);

    return error.response?.data?.message ||
        (error.response
            ? 'Yêu cầu không thành công'
            : 'Không thể kết nối máy chủ. Kiểm tra mạng.');
}

export default api;
