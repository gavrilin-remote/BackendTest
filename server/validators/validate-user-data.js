import {
    validateCity, validateCNIC, validateEmail,
    validateFirstName,
    validateLastName,
    validatePassword,
    validatePhone,
    validateUsername
} from "./user/fields.js";

/**
 * Validates and parses user data based on the provided request body and required fields.
 *
 * @param {Object} body - The request body containing user data to validate.
 * @param {string[]} [requiredFields=[]] - An array of fields that are required to be validated and parsed.
 * @returns {Object} Returns an object containing validation success status, errors if any, and parsed data if successful.
 *
 * @property {boolean} success - Indicates whether the validation was successful.
 * @property {Object[]} [data] - The parsed user data if validation is successful.
 * @property {string[]} [errors] - An array of error messages if validation fails.
 */
export const validateAndParseUserData = (body, requiredFields = []) => {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return {
            success: false,
            errors: ['Invalid request body']
        };
    }

    const isRequired = (field) => requiredFields.includes(field)

    // @dev I think developing a full schema builder would be overkill in this case.
    // @dev However, I would prefer to use Zod or class-validator to build proper DTO.
    const validateData = {
        password: validatePassword(body.password, {required: isRequired("password")}),
        firstName: validateFirstName(body.firstName, {required: isRequired("firstName")}),
        lastName: validateLastName(body.lastName, {required: isRequired("lastName")}),
        username: validateUsername(body.username, {required: isRequired("username")}),
        phone: validatePhone(body.phone, {required: isRequired("phone")}),
        city: validateCity(body.city, {required: isRequired("city")}),
        CNIC: validateCNIC(body.CNIC, {required: isRequired("CNIC")}),
        email: validateEmail(body.email, {required: isRequired("email")}),
    }

    const errors = Object.values(validateData).reduce((acc, value) => {
        if (value.error) {
            acc.push(value.error);
        }
        return acc;
    }, [])

    if (errors.length) {
        return {
            success: false,
            errors
        };
    }

    const data = Object.entries(validateData).reduce((acc, [key, {value}]) => {
        acc[key] = value;
        return acc;
    }, {})

    return {
        success: true,
        data
    };
};