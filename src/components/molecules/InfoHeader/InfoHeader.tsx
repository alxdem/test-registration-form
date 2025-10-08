import styles from './InfoHeader.module.css';
import type {InfoHeaderProps} from './InfoHeader.props';
import IconLogo from '../../../assets/images/logo.svg?react';
import cn from 'classnames';

const InfoHeader = ({title, text, className}: InfoHeaderProps) => {
    return (
        <div className={cn(styles.header, className)}>
            <IconLogo className={styles.logo} />
            {title && <h3 className={styles.title}>{title}</h3>}
            {text && <p className={styles.text}>{text}</p>}
        </div>
    );
};

export default InfoHeader;