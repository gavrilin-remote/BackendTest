import {validateAndParseUserData} from "../validators/validate-user-data.js";
import {createError} from "../utils/error.js";

export function validateCreateEmployeeBody(
    req,
    res,
    next
) {
    // @dev password is required since route is perform password hashing
    const result = validateAndParseUserData(req.body, ["password", "username", "phone"]);

    if (!result.success) {
        return next(createError(400, result.errors.join("; ")))
    }

    req.body = result.data;
    return next();
}