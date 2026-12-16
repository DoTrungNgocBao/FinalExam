
import axios from 'axios';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

// BACKEND RENDER
export const BASE_URL =
    'https://ocean-express-nha-trang.onrender.com';

const TOKEN_KEY = 'ocean_access_token';

let webToken = null;

// LUU TOKEN
export async function saveToken(token) {
    if (Platform.OS === 'web') {
        webToken = token;
    } else {
        await SecureStore.setItemAsync(TOKEN_KEY, token);
    }
}

// LAY TOKEN
export async function getToken() {
    if (Platform.OS === 'web') {
        return webToken;
    }

    return await SecureStore.getItemAsync(TOKEN_KEY);
}

// XOA TOKEN
export async function removeToken() {
    if (Platform.OS === 'web') {
        webToken = null;
    } else {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
    }
}

// CAU HINH API
const api = axios.create({
    baseURL: BASE_URL + '/api',
    timeout: 60000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// TU DONG GAN TOKEN
api.interceptors.request.use(async config => {
    const token = await getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// XU LY LOI
export function errorMessage(error) {
    console.log('API Error:', error.message);

    if (error.code === 'ECONNABORTED') {
        return 'Máy chủ phản hồi chậm. Vui lòng thử lại.';
    }

    return error.response?.data?.message ||
        (error.response
            ? 'Yêu cầu không thành công'
            : 'Không thể kết nối máy chủ. Kiểm tra mạng.');
}

export default api;
