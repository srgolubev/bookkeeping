import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { generateWithClaude, generateWithGemini } from '@/lib/ai';

export async function POST(req: NextRequest) {
    const session = await getSession();
    if (!session.isLoggedIn) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { prompt, model, language } = await req.json();

        if (!prompt || !model || !language) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        let result;
        if (model === 'claude') {
            result = await generateWithClaude(prompt, language);
        } else if (model === 'gemini') {
            result = await generateWithGemini(prompt, language);
        } else {
            return NextResponse.json({ error: 'Invalid model' }, { status: 400 });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error('Generate error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Generation failed' },
            { status: 500 }
        );
    }
}
