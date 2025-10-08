export interface LoginFormData {
    email: string;
    password: string;
}

export type ApiResponse =
    {
        success: true,
        data: {
            message: string;
        }
    }
    | {
        success: false,
        error: string
    };