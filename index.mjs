import OpenAI from "openai";

const client = new OpenAI();

const response = await client.responses.create({
    model: "gpt-6.2-astra",
    input: "Respondé únicamente: Conexión exitosa."
});

console.log(response.output_text);