import styles from './Field.module.css';
import type {FieldProps} from './Field.props';
import {cloneElement} from 'react';
import cn from 'classnames';

const Field = ({children, icon, error, disabled}: FieldProps) => {
    const iconElement = icon
        ? cloneElement(icon, { className: styles.icon})
        : null;
    const childrenElement = children
        ? cloneElement(children, { className: cn(children.props.className, styles.children) })
        : null;

    const classes = cn(
        styles.field,
        disabled && styles.disabled,
    );

    return (
        <label className={classes}>
            {iconElement}
            {childrenElement}
            {error && <span className={styles.error}>{error}</span>}
        </label>
    );
};

export default Field;