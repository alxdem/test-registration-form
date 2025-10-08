import type {InputProps} from './Input.props';
import styles from './Input.module.css';
import cn from 'classnames';
import {memo} from 'react';

const Input = memo(({
                   name,
                   className,
                   ref,
                   type = 'text',
                   placeholder,
                   value,
                   isIcon,
                   isError,
                   onBlur,
                   onChange,
               }: InputProps) => {
    const classes = cn(
        styles.input,
        isIcon && styles.isIcon,
        isError && styles.isError,
        className,
    );

    return (
        <input
            ref={ref}
            className={classes}
            type={type}
            name={name}
            value={value}
            placeholder={placeholder}
            onBlur={onBlur}
            onChange={(e) => onChange?.(e.target.value)}
        />
    );
});

export default Input;