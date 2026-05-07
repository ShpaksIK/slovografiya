export const validateAuthForm = (loginValue: string, passwordValue: string, setError: React.Dispatch<React.SetStateAction<string>>): boolean => {
    if (loginValue.trim().length < 3) {
        setError('Логин должен содержать более 2-х символов');
        return false;
    } else if (passwordValue.trim().length < 3) {
        setError('Пароль должен содержать более 2-х символов');
        return false;
    }
    setError('');

    return true;
}