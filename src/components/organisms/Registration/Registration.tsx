import FormLogin from '../../molecules/FormLogin/FormLogin';
import InfoHeader from '../../molecules/InfoHeader/InfoHeader';
import Button from '../../atoms/Button/Button';
import FormCode from '../../molecules/FormCode/FormCode';
import IconArrow from '../../../assets/images/arrow.svg?react';
import styles from './Registration.module.css';
import type {LoginFormData} from '../../../models';
import {useState} from 'react';

const Registration = () => {
    const TITLE_TEXT_STEP_1 = 'Sign in to your account to continue';
    const TITLE_TEXT_STEP_2 = 'Two-Factor Authentication';
    const AUTHENTICATOR_TEXT = 'Enter the 6-digit code from the Google Authenticator app';

    const [step, setStep] = useState<number>(1);
    const [loginFormData, setLoginFormData] = useState<LoginFormData>({
        email: '',
        password: '',
    });

    const formLoginSubmit = (info: LoginFormData) => {
        setLoginFormData(info);
        setStep(2);
    };

    const formCodeSubmit = () => {
        setStep(3);
    };

    return (
        <div className={styles.registration}>
            {step === 2 &&
                <Button
                    className={styles.buttonBack}
                    view='square'
                    onClick={() => setStep(1)}
                >
                    <IconArrow />
                </Button>
            }
            {step !== 3 &&
                <InfoHeader
                    className={styles.header}
                    title={step === 1 ? TITLE_TEXT_STEP_1 : TITLE_TEXT_STEP_2}
                    text={step === 1 ? '' : AUTHENTICATOR_TEXT}
                />
            }
            {step === 1 &&
                <FormLogin
                    initialData={loginFormData}
                    onSubmit={formLoginSubmit}
                />
            }
            {step === 2 &&
                <FormCode
                    size={6}
                    onSubmit={formCodeSubmit}
                />
            }
            {step === 3 &&
                <p>Congratulations! You've logged in.</p>
            }
        </div>
    );
};

export default Registration;