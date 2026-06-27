const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function extractMeetingInsights(transcript) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{
      role: 'system',
      content: `You are a meeting analyst. Extract structured information from meeting transcripts.
      Return ONLY valid JSON, no markdown, no explanation.`
    }, {
      role: 'user',
      content: `Extract from this transcript:
      
${transcript}

Return this exact JSON format:
{
  "title": "short meeting title (max 6 words)",
  "summary": "3 sentences max summary",
  "participants": ["name or Speaker 0, Speaker 1 etc"],
  "decisions": ["list of decisions made"],
  "actionItems": [
    { "text": "what needs to be done", "assignee": "who", "dueDate": null }
  ],
  "topics": ["main topics discussed"]
}`
    }],
    temperature: 0.1
  });

  return JSON.parse(response.choices[0].message.content);
}

async function generateEmbedding(text) {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text
  });
  return response.data[0].embedding;
}

module.exports = { extractMeetingInsights, generateEmbedding };
