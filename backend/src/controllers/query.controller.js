const { generateEmbedding } = require('../services/openai.service');
const supabase = require('../services/supabase.service');
const Meeting = require('../models/Meeting');
const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function queryMemory(req, res) {
  const { question } = req.body;
  const userId = req.user ? req.user.id : 'unknown';

  try {
    // Step 1: Embed the question
    const questionEmbedding = await generateEmbedding(question);

    // Step 2: Find relevant chunks in Supabase
    const { data: chunks, error } = await supabase.rpc('search_meetings', {
      query_embedding: questionEmbedding,
      user_id_filter: userId,
      match_count: 8
    });

    if (error) throw error;

    if (!chunks || chunks.length === 0) {
      return res.json({ answer: "I couldn't find anything relevant in your meetings.", sources: [] });
    }

    // Step 3: Get meeting metadata from MongoDB
    const meetingIds = [...new Set(chunks.map(c => c.meeting_id))];
    const meetings = await Meeting.find({ _id: { $in: meetingIds } });
    const meetingMap = Object.fromEntries(meetings.map(m => [m._id.toString(), m]));

    // Step 4: Build context and ask GPT-4o-mini for the answer
    const context = chunks.map(chunk => {
      const meeting = meetingMap[chunk.meeting_id];
      const date = meeting ? new Date(meeting.startedAt).toDateString() : 'Unknown date';
      return `[${date}] ${chunk.content}`;
    }).join('\n\n---\n\n');

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{
        role: 'system',
        content: 'You answer questions about past meetings based on provided context. Be specific and cite dates.'
      }, {
        role: 'user',
        content: `Context from meetings:\n\n${context}\n\nQuestion: ${question}`
      }],
      temperature: 0.2
    });

    res.json({
      answer: response.choices[0].message.content,
      sources: chunks.map(c => ({
        meetingId: c.meeting_id,
        excerpt: c.content.substring(0, 100) + '...',
        similarity: Math.round(c.similarity * 100)
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { queryMemory };
