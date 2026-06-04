import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL
    || "http://localhost:5500/api";

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    timeout: 10000,
});

axiosInstance.interceptors.response.use(
    res => res,
    (error) => {
        if (axios.isAxiosError(error)) {
            const status = error.response?.status ?? 500;
            const message =
                error.response?.data?.message ||
                error.message ||
                "Request failed";

            throw new APIError(
                status,
                message,
                error.response?.data
            );
        }

        throw error;
    }
);

class APIError extends Error {
    public status: number;
    public data: any;

    constructor(status: number, message: string, data: unknown) {
        super(message);

        this.status = status;
        this.data = data;
    }
}

export default axiosInstance;
export { APIError };
