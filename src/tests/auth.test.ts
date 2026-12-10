import { describe, expect, test} from "vitest";
import { getAPIKey } from "../api/auth.js";

describe("getAPIKey", () => {
    test ("returns the API key if the authorization header is present and valid", () => {
        const headers = {
            "authorization": 'ApiKey my-api-key',
        };
        const apiKey = getAPIKey(headers);
        expect(apiKey).toBe("my-api-key"); 
    });
}}}}}}}}}}
    test("returns null if the authorization header is less than 2 parts", () => {
        const headers = {
            "authorization": "ApiKey",
        };
        const apiKey = getAPIKey(headers);
        expect(apiKey).toBeNull();
    });

    test("returns null if the authorization header is not equal to ApiKey", () => {
        const headers = {
            "authorization": 'Bearer my-api-key',
        };
        const apiKey = getAPIKey(headers);
        expect(apiKey).toBeNull();
    });

    test("returns null if there is no authorization header", () => {
        const headers = {};
        const apiKey = getAPIKey(headers);
        expect(apiKey).toBeNull();
    });
});
