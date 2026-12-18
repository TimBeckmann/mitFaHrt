const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MIN_PASSWORD_LENGTH = 6;
const MIN_DISPLAY_NAME_LENGTH = 4;

export function validateEmail(email: string): boolean {
    if (!email || email.length > MAX_EMAIL_LENGTH) {
        return false
    }
    if (!EMAIL_REGEX.test(email)) {
        return false
    }
    return true
}

export function validatePassword(password: string): boolean {
    if (password.length < MIN_PASSWORD_LENGTH) {
        return false;
    }
    return true;
}

export function validatePasswords(password: string, passwordRepeat: string): boolean {
    if (!validatePassword(password)) {
        return false;
    }
    if (!validatePassword(passwordRepeat)) {
        return false;
    }
    if (password !== passwordRepeat) {
        return false;
    }
    return true;
}

export function validateDisplayName(displayName: string): boolean {
    if (displayName.length < MIN_DISPLAY_NAME_LENGTH) {
        return false;
    }
    return true;
}

export function validateForm(
    displayName: string,
    email: string,
    password: string,
    passwordRepeat: string): {
        isDisplayNameValid: boolean,
        isEmailValid: boolean,
        arePasswordsValid: boolean,
        isFormValid: boolean
    } {
    let isFormValid = true;
    const isDisplayNameValid = validateDisplayName(displayName);
    const isEmailValid = validateEmail(email);
    const arePasswordsValid = validatePasswords(password, passwordRepeat);

    if (!isEmailValid || !arePasswordsValid || !isDisplayNameValid) {
        isFormValid = false;
    }
    return { isDisplayNameValid, isEmailValid, arePasswordsValid, isFormValid }
}
