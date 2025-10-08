import type {ButtonProps} from './Button.props';
import styles from './Button.module.css';
import cn from 'classnames';
import IconSpinner from '../../../assets/images/spinner.svg?react';
import {memo} from 'react';

const Button = memo(({children, isLoading, className, disabled, onClick, view = 'standard', type = 'button'}: ButtonProps) => {
    const classes = cn(
        styles.button,
        className,
        view && styles[`button_${view}`],
    );

    return (
        <button
            className={classes}
            type={type}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
            {isLoading && <IconSpinner className={styles.spinner} />}
        </button>
    );
});

export default Button;