import gemini from "../providers/gemini";

const validateUserQuery = (query: string) => {
    query = query.trim();

    if (!query) {
        throw new Error("User query cannot be empty");
    }

    if (query.length > 5000) {
        throw new Error("Query too big");
    }
}

export { validateUserQuery, serveUserQuery };

const serveUserQuery = (query: string, model: string) => {
    validateUserQuery(query);
    switch (model) {
        case "gemini":
            return gemini.serveUserQuery(query);
        default:
            throw new Error("Invalid model");
    }
}