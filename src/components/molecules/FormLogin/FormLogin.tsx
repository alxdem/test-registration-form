import Input from '../../atoms/Input/Input';
import Field from '../../atoms/Field/Field';
import Button from '../../atoms/Button/Button';
import IconUser from '../../../assets/images/user.svg?react';
import IconLock from '../../../assets/images/lock.svg?react';
import styles from './FormLogin.module.css';
import cn from 'classnames';
import type {LoginProps} from './FormLogin.props';
import {type FormEvent, useEffect, useState, useRef} from 'react';
import useEmail from '../../../hooks/useEmail';

const FormLogin = ({initialData, className, action, onSubmit}: LoginProps) => {
    const {emailValue, emailError, setEmailValue, checkEmail} = useEmail();
    const [password, setPassword] = useState('');
    const emailInputRef = useRef<HTMLInputElement>(null);

    const isSubmitDisabled = emailValue.length < 1 || emailError.length > 1 || password.length < 1;

    useEffect(() => {
        emailInputRef.current?.focus();
    }, []);

    useEffect(() => {
        const {email, password} = initialData || {};
        if (email) {
            setEmailValue(email);
        }
        if (password) {
            setPassword(password);
        }
    }, [initialData]);

    const formSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const userData = {
            email: emailValue,
            password,
        };
        onSubmit?.(userData);
    };

    return (
        <form
            action={action}
            className={cn(styles.form, className)}
            onSubmit={formSubmit}
        >
            <Field icon={<IconUser/>} error={emailError}>
                <Input
                    ref={emailInputRef}
                    name='email'
                    value={emailValue}
                    placeholder='Email'
                    onBlur={checkEmail}
                    onChange={setEmailValue}
                    isError={emailError.length > 0}
                    isIcon
                />
            </Field>
            <Field icon={<IconLock/>}>
                <Input
                    name='password'
                    type='password'
                    value={password}
                    placeholder='Password'
                    onChange={setPassword}
                    isIcon
                />
            </Field>
            <Button
                type='submit'
                disabled={isSubmitDisabled}
            >
                Log in
            </Button>
        </form>
    );
};

export default FormLogin;