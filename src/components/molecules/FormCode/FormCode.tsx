import type {FormCodeProps} from './FormCode.props';
import Button from '../../atoms/Button/Button';
import Field from '../../atoms/Field/Field';
import styles from './FormCode.module.css';
import {useState, useRef, useEffect, type KeyboardEvent, type FocusEvent} from 'react';
import cn from 'classnames';
import {useMutation} from '@tanstack/react-query';
import {isSuccessResponse} from '../../../utils/methods';
import {sendCode, sendNewCode} from '../../../utils/api';
import type {ApiResponse} from '../../../models';

const FormCode = ({size, action, name = 'code', onSubmit}: FormCodeProps) => {
    const TIMER_VALUE = 10 * 1000;

    const [values, setValues] = useState(Array(size).fill(''));
    const [isExpired, setIsExpired] = useState(false);
    const [error, setError] = useState('');
    const inputs = useRef<(HTMLInputElement | null)[]>([]);
    const timerId = useRef<ReturnType<typeof setTimeout>>(null);

    const inputClasses = cn(
        styles.input,
        error.length > 0 && styles.isError,
    );

    const codeResult = [...values].join('');
    const isBtnGetActive = isExpired && codeResult.length < 1;
    const isBtnSubmitActive = !isBtnGetActive && codeResult.length === size;

    const sendNewCodeMutation = useMutation<ApiResponse>({
        mutationFn: sendNewCode,
        onSuccess: () => {
            setIsExpired(false);
        },
    });

    const sendCodeMutation = useMutation<ApiResponse, Error, string>({
        mutationFn: (code: string) =>  sendCode(code),
        onSuccess: (data: ApiResponse) => {
            if (data.success) {
                onSubmit();
            } else {
                setError(data.error);
            }
        },
    });

    const successData = isSuccessResponse(sendNewCodeMutation.data)
        ? sendNewCodeMutation.data.data
        : null;
    const isMessageActive = successData !== null
        && !isExpired
        && codeResult.length !== size;

    useEffect(() => {
        inputs.current[0]?.focus();
    }, []);

    useEffect(() => {
        if (!isExpired) {
            timerId.current = setTimeout(() => {
                setIsExpired(true);
            }, TIMER_VALUE);
        }

        return () => {
            if (timerId.current) {
                clearTimeout(timerId.current);
            }
        }
    }, [isExpired]);

    const valueChange = (value: string, index: number) => {
        const char = value.slice(-1);
        const isAllowSymbol = /^\d$/.test(char) || value === '';
        if (!isAllowSymbol) {
            return;
        }

        const newValues = [...values];
        newValues[index] = char;
        setValues(newValues);
        setError('');

        if (value && index < size - 1) {
            inputs.current[index + 1]?.focus();
        }
    };

    const keyDown = (e: KeyboardEvent, index: number) => {
        if (e.key === 'Backspace' && !values[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    const onFocus = (e: FocusEvent<HTMLInputElement>) => {
        const input = e.currentTarget;
        setTimeout(() => {
            input.setSelectionRange(0, 1);
        }, 0);
    }

    const getNewCode = () => {
        sendNewCodeMutation.mutate();
    }

    const submit = () => {
        sendCodeMutation.mutate(codeResult);
    };

    return (
        <form
            action={action}
            className={styles.form}
        >
            <Field
                error={error}
                disabled={sendNewCodeMutation.isPending || sendCodeMutation.isPending}
            >
                <div className={styles.inputs}>
                    {values.map((value, index) => (
                        <input
                            key={index}
                            ref={element => {
                                inputs.current[index] = element
                            }}
                            className={inputClasses}
                            name={`${name}-${index}`}
                            value={value}
                            inputMode='numeric'
                            onChange={(e) => valueChange(e.target.value, index)}
                            onKeyDown={(e) => keyDown(e, index)}
                            onFocus={onFocus}
                        />
                    ))}
                </div>
            </Field>

            {isBtnGetActive &&
                <Button
                    className={styles.submit}
                    onClick={getNewCode}
                    isLoading={sendNewCodeMutation.isPending}
                    disabled={sendNewCodeMutation.isPending}
                >
                    Get new
                </Button>
            }
            {isBtnSubmitActive &&
                <Button
                    className={styles.submit}
                    onClick={submit}
                    isLoading={sendCodeMutation.isPending}
                    disabled={sendCodeMutation.isPending}
                >
                    Continue
                </Button>}
            {isMessageActive && <p className={styles.message}>{successData?.message}</p>}
        </form>
    );
};

export default FormCode;