import type {ComponentPropsWithoutRef} from 'react';

export interface InfoHeaderProps extends ComponentPropsWithoutRef<'div'> {
    title?: string;
    text?: string;
}