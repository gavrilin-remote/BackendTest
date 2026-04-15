export const selectUserIdFromParams = (paramName = "userId") =>
    (req) =>
        req.params[paramName];