import type {ApiResponse} from '../../src/models';

export const successRes: ApiResponse = {
    success: true,
    data: {
        message: 'Successfully login',
    }
}