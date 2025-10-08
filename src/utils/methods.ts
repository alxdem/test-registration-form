import {EMAIL_REGEXP} from './variables';
import type {ApiResponse} from '../models';

export const isEmail = (value: string) => EMAIL_REGEXP.test(value);

export const fakeFetch = <T>(data: T): Promise<T> => {
    const delay = 1200;

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, delay);
    });
};

export const isSuccessResponse = (data: ApiResponse | undefined): data is Extract<ApiResponse, {success: true}> => {
    return data?.success === true;
};