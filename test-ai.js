const fetch = require('node-fetch');

async function test() {
    const requestBody = {
        messages: [
            { role: "system", content: "You are an expert tutor." },
            { role: "user", content: "Create a mindmap about Python programming. Respond with JSON format with a root node." }
        ],
        response_format: { type: "json_object" },
        temperature: 0.2,
        stream: false,
        max_tokens: 4000
    };

    try {
        const response = await fetch('http://localhost:4002/api/ai/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });
        const rawText = await response.text();
        console.log("STATUS:", response.status);
        console.log("RAW TEXT:\n", rawText);
    } catch (e) {
        console.error(e);
    }
}
test();
