import {useState, useCallback} from 'react';
import {isEmail} from '../utils/methods';

const useEmail = (value = '') => {
    const EMAIL_ERROR_TEXT = 'Please enter a valid email';

    const [emailValue, setEmailValue] = useState(value);
    const [emailError, setEmailError] = useState('');

    const checkEmail = useCallback(() => {
        const errorText = isEmail(emailValue) || emailValue === '' ? '' : EMAIL_ERROR_TEXT;
        setEmailError(errorText);
    }, [emailValue]);

    return {emailValue, emailError, setEmailValue, checkEmail}
};

export default useEmail;