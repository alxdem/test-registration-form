import {fakeFetch} from './methods';
import type {ApiResponse} from '../models';
import {successRes} from '../../public/mock/send-code-success.ts';
import {errorRes} from '../../public/mock/send-code-error.ts';
import {newCodeRes} from '../../public/mock/get-code.ts';

export const sendCode = (value: string) => {
    const CORRECT_CODE = '123456';

    const res = value === CORRECT_CODE ? successRes : errorRes;

    return fakeFetch<ApiResponse>(res);
};

export const sendNewCode = () => {
    return fakeFetch<ApiResponse>(newCodeRes);
};