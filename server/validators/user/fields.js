import { sanitizeString } from '../common/helpers.js'
import _validator from 'validator';
const validator = _validator.default;

export const validatePassword = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "Password is required" };
    }

    // @dev 64 is the most optimal maximum value for bcrypt hashing
    if (value && !validator.isLength(value, { min: 6, max: 64 })) {
        return { value, error: "Password must be between 6 and 128 characters" };
    }

    return { value };
};

export const validateFirstName = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "First name is required" };
    }


    if (value && !validator.isLength(value, { min: 2, max: 100 })) {
        return { value, error: "First name must be between 2 and 100 characters" };
    }

    return { value };
};

export const validateLastName = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "Last name is required" };
    }

    if (value && !validator.isLength(value, { min: 2, max: 100 })) {
        return { value, error: "Last name must be between 2 and 100 characters" };
    }

    return { value };
};

export const validateUsername = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "Username is required" };
    }

    if (value && !validator.isLength(value, { min: 3, max: 50 })) {
        return { value, error: "Username must be between 3 and 50 characters" };
    } else if (value && !validator.isAlphanumeric(value, 'en-US', { ignore: '_-' })) {
        return { value, error: "Username may contain only letters, numbers, underscores, and hyphens" };
    }

    return { value };
};

export const validatePhone = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "Phone is required" };
    }

    if (value && !validator.isMobilePhone(value, 'any', { strictMode: false })) {
        return { value, error: "Phone is invalid" };
    }

    return { value };
};

export const validateCity = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "City is required" };
    }

    if (value && !validator.isLength(value, { min: 2, max: 100 })) {
        return { value, error: "City must be between 2 and 100 characters" };
    }

    return { value };
};

export const validateCNIC = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "CNIC is required" };
    }

    if (value && !validator.matches(value, /^[0-9]{5}-[0-9]{7}-[0-9]$/)) {
        return { value, error: "CNIC format is invalid" };
    }

    return { value };
};

export const validateEmail = (input, { required = false } = {}) => {
    const value = sanitizeString(input);

    if (!value && required) {
        return { value, error: "Email is required" };
    }

    if (value && !validator.isEmail(value)) {
        return { value, error: "Email is invalid" };
    }

    return { value: value ? value.toLowerCase() : undefined };
};