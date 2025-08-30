/**
 * Extracts text from an image file using the Upstage Solar OCR API.
 * NOTE: Calling this from the frontend is NOT recommended for production
 * due to API key exposure and potential CORS issues. A backend proxy is the best practice.
 *
 * @param file The image file to process.
 * @returns A promise that resolves to the extracted text.
 */
export const extractTextFromImage = async (file: File): Promise<string> => {
    // IMPORTANT: Store your API key in a .env file in the root of your project.
    // e.g., REACT_APP_OCR_API_KEY=your_upstage_api_key
    const apiKey = process.env.REACT_APP_OCR_API_KEY;

    if (!apiKey) {
        throw new Error("Upstage OCR API key is not configured. Please set REACT_APP_OCR_API_KEY in your environment variables.");
    }

    const formData = new FormData();
    formData.append("document", file);
    formData.append("model", "ocr");

    try {
        const response = await fetch("https://api.upstage.ai/v1/document-digitization", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
            },
            body: formData,
        });

        if (!response.ok) {
            let errorBody;
            try {
                errorBody = await response.json();
            } catch (e) {
                errorBody = { message: 'Unknown error and invalid JSON response from server.' };
            }
            throw new Error(`OCR API request failed with status ${response.status}: ${errorBody.message || 'Unknown error'}`);
        }

        const result = await response.json();
        
        // The API response contains a 'text' field with the extracted content.
        return result.text || '';

    } catch (error) {
        console.error("Error during OCR processing:", error);
        if (error instanceof TypeError && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
             throw new Error("A network error or CORS issue occurred. The OCR API likely needs to be called from a backend server, not directly from the browser, to bypass browser security restrictions.");
        }
        throw new Error(`Failed to process image with OCR. ${error instanceof Error ? error.message : 'Please check the console for details.'}`);
    }
};
