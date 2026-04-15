import {validateAndParseUserData} from "../validators/validate-user-data.js";
import {createError} from "../utils/error.js";

export function validateCreateClientBody(
    req,
    res,
    next
) {
    // @dev email is required since route is perform search by email
    const result = validateAndParseUserData(req.body, ["email", "username", "phone"]);

    if (!result.success) {
        return next(createError(400, result.errors.join("; ")))
    }

    req.body = result.data;
    return next();
}