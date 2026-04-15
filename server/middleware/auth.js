import jwt from 'jsonwebtoken';
import { createError } from '../utils/error.js';

export const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authtoken;
        if (!token) return next(createError(401, 'Token is required'))

        const decodedData = await jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodedData;

        next();
    } catch (err) {
        next(createError(401, 'Invalid token'));
    }
};

export const verifyEmployee = (req, res, next) => {
    try {
        verifyToken(req, res, () => {
            const allowedRoles = ['employee', 'manager', 'super_admin'];
            if (allowedRoles.includes(req.user.role)) {
                next();
            } else {
                next(createError(403, 'Only employee can access this route'))
            }
        });
    } catch (err) {
        next(createError(500, err.message));
    }
};


export const verifyManager = (req, res, next) => {
    try {
        verifyToken(req, res, () => {
            const allowedRoles = ['manager', 'super_admin'];
            if (allowedRoles.includes(req.user.role)) {
                next();
            } else {
                next(createError(403, 'Only manager can access this route'))
            }
        });
    } catch (err) {
        next(createError(500, err.message));
    }
};

export const verifySuperAdmin = (req, res, next) => {
    try {
        verifyToken(req, res, () => {
            if (req.user.role === 'super_admin') {
                next();
            } else {
                next(createError(403, 'Access denied'))
            }
        });
    } catch (err) {
        next(createError(500, err.message));
    }
};

/**
 * Middleware to verify if the requesting user is allowed to perform an action
 * based on their user ID or assigned roles.
 *
 * @dev I added allowed roles to bypass the same user check,
 * I think this will be a semantically correct since
 * manager still have an access to the all users.
 *
 * @param {function} userIdSelector - A callback function that extracts the target user ID from the request object.
 * @param {Array<string>} allowedRoles - An array of roles that are granted automatic access without further verification.
 * @returns {function} Middleware function for Express.js.
 *
 * The middleware performs the following checks:
 * 1. Authenticates the user by verifying their token.
 * 2. Grants access if the user's role is included in `allowedRoles`.
 * 3. If the user's role is not in `allowedRoles`, it matches the user's ID (`req.user.uid`) with the target ID retrieved via `userIdSelector`.
 * 4. Throws an error or proceeds to the next middleware based on the validation results.
 *
 * Errors:
 * - `429`: Thrown if no user ID is provided in the request and `userIdSelector` fails to retrieve one.
 * - `403`: Thrown if the requesting user is not authorized to access the target user's data or action.
 * - `500`: Internal server error in case of unexpected exceptions.
 */
export const verifyIsSameUser = (userIdSelector, allowedRoles) =>(req, res, next) =>{
    try {
        // @dev I don't like the approach of passing one middleware as the `next` function for another.
        // It resembles old-fashioned callback hell.
        // TODO: eliminate verifyToken calls, strictly validate authorized user in request.
        verifyToken(req, res, () => {
            if (allowedRoles.includes(req.user.role)) {
                next();
            } else {
                let requestedUserId;
                if(typeof userIdSelector === 'function') {
                    // @dev Used a selector here to ensure middleware unification.
                    // Middleware should not be aware of how the request receives the userId.
                    requestedUserId = userIdSelector(req)
                }

                if(!requestedUserId){
                    next(createError(429, 'User id is not provided in the request'))
                }

                if(req.user._id === requestedUserId){
                    next();
                }else{
                    next(createError(403, 'Access denied'))
                }
            }
        });
    } catch (err) {
        next(createError(500, err.message));
    }
}