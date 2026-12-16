
// API URL
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

// Load tasks from API
export async function getTasks() {

    const response = await fetch(API_URL);

    // Check API response
    if (!response.ok) {
        throw new Error("Unable to load tasks.");
    }

    const data = await response.json();

    return data;
}
