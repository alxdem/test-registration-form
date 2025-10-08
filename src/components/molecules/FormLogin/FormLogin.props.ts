import type {ComponentPropsWithoutRef} from 'react';
import type {LoginFormData} from '../../../models';

export interface LoginProps extends Omit<ComponentPropsWithoutRef<'form'>, 'onSubmit'> {
    initialData?: LoginFormData;
    onSubmit?: (info: LoginFormData) => void;
}