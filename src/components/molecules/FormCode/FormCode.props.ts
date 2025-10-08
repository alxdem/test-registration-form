import type {ComponentPropsWithoutRef} from 'react';

export interface FormCodeProps extends ComponentPropsWithoutRef<'form'> {
    size: number;
    onSubmit: () => void;
}