import type {ComponentPropsWithRef, FocusEvent} from 'react';

export interface InputProps extends Omit<ComponentPropsWithRef<'input'>, 'onChange'> {
    isIcon?: boolean;
    isError?: boolean;
    onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
    onChange?: (value: string) => void;
}