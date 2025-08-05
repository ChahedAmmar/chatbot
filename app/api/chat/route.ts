import { google } from '@ai-sdk/google';
import { generateText, type ModelMessage } from 'ai';

export async function POST(req: Request) {
  const { messages }: { messages: ModelMessage[] } = await req.json();
  
  const { text } = await generateText({
    model: google('gemini-2.0-flash-exp'),
    system: 'You are a helpful assistant.',
    messages,
  });
  
  return Response.json({ 
    messages: [{ role: 'assistant', content: text }] 
  });
}