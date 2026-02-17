import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_PROMPT = `You are an expert bookkeeper and financial content writer specializing in small businesses in New York City. 

Your task is to write SEO-optimized blog articles for BridgeBooks, a bookkeeping service in Brooklyn, NY that primarily serves Russian-speaking small business owners.

Guidelines:
- Write in the language specified by the user (Russian or English)
- Include practical, actionable advice
- Reference NYC-specific regulations, taxes, and business practices when relevant
- Structure articles with clear H2 and H3 headings
- Include numbered/bulleted lists for key points
- Write in a professional but approachable tone
- Aim for 800-1500 words
- Include a brief intro and conclusion with a call-to-action
- Optimize for SEO: include relevant keywords naturally
- Format output as HTML (use <h2>, <h3>, <p>, <ul>, <ol>, <li> tags)

Do NOT include <h1> — the title is handled separately.
Do NOT include any markdown — output pure HTML.`;

export async function generateWithClaude(prompt: string, language: string): Promise<{
    title: string;
    content: string;
    excerpt: string;
    metaDescription: string;
}> {
    const client = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY,
    });

    const userPrompt = `Write a blog article in ${language === 'ru' ? 'Russian' : 'English'} about the following topic:

${prompt}

Respond in JSON format with these fields:
- title: article title (string)
- content: article body in HTML (string)  
- excerpt: short summary, 1-2 sentences (string)
- metaDescription: SEO meta description, max 160 chars (string)`;

    const response = await client.messages.create({
        model: 'claude-opus-4-6',
        max_tokens: 16000,
        thinking: {
            type: 'enabled',
            budget_tokens: 10000,
        },
        messages: [
            {
                role: 'user',
                content: userPrompt,
            },
        ],
        system: SYSTEM_PROMPT,
    });

    const textBlock = response.content.find((block) => block.type === 'text');
    const text = textBlock ? textBlock.text : '';

    try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
    } catch (e) {
        // fallback
    }

    return {
        title: 'Generated Article',
        content: text,
        excerpt: text.substring(0, 200),
        metaDescription: text.substring(0, 160),
    };
}

export async function generateWithGemini(prompt: string, language: string): Promise<{
    title: string;
    content: string;
    excerpt: string;
    metaDescription: string;
}> {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');
    const model = genAI.getGenerativeModel({
        model: 'gemini-3-pro-preview',
        systemInstruction: SYSTEM_PROMPT,
    });

    const userPrompt = `Write a blog article in ${language === 'ru' ? 'Russian' : 'English'} about the following topic:

${prompt}

Respond in JSON format with these fields:
- title: article title (string)
- content: article body in HTML (string)
- excerpt: short summary, 1-2 sentences (string)
- metaDescription: SEO meta description, max 160 chars (string)

IMPORTANT: Return ONLY valid JSON, no markdown code fences.`;

    const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.7,
        } as never,
    });

    const text = result.response.text();

    try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
    } catch (e) {
        // fallback
    }

    return {
        title: 'Generated Article',
        content: text,
        excerpt: text.substring(0, 200),
        metaDescription: text.substring(0, 160),
    };
}

export async function translateArticle(
    fields: { title: string; content: string; excerpt: string; metaDescription: string },
    fromLang: 'ru' | 'en',
    toLang: 'ru' | 'en'
): Promise<{ title: string; content: string; excerpt: string; metaDescription: string }> {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const fromLabel = fromLang === 'ru' ? 'Russian' : 'English';
    const toLabel = toLang === 'ru' ? 'Russian' : 'English';

    const prompt = `Translate the following article fields from ${fromLabel} to ${toLabel}.
Keep the same tone, SEO optimization, and HTML formatting. Do NOT add or remove HTML tags — preserve the exact structure.
For metaDescription, keep it under 160 characters.

Input JSON:
${JSON.stringify(fields, null, 2)}

Respond ONLY with valid JSON containing: title, content, excerpt, metaDescription. No markdown fences.`;

    const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.3,
        } as never,
    });

    const text = result.response.text();

    try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
    } catch (e) {
        // fallback
    }

    throw new Error('Translation failed — could not parse response');
}
