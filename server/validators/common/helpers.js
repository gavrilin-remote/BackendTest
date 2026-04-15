export const sanitizeString = (input) => {
    if (typeof input !== "string") return undefined;

    const value = input.trim();
    return value === "" ? undefined : value;
};