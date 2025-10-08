import type {ComponentPropsWithoutRef} from 'react';

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
    view?: 'standard' | 'square';
    isLoading?: boolean;
}