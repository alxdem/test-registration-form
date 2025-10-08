import type {ComponentPropsWithoutRef, ReactElement, SVGProps} from 'react';

export interface FieldProps extends ComponentPropsWithoutRef<'label'> {
    icon?: ReactElement<SVGProps<SVGElement>>;
    children?: ReactElement<{className?: string}>;
    error?: string;
    disabled?: boolean;
}