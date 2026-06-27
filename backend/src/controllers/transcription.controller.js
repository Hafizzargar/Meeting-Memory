const Meeting = require('../models/Meeting');
const { transcribeAudio } = require('../services/deepgram.service');
const { extractMeetingInsights, generateEmbedding } = require('../services/openai.service');
const supabase = require('../services/supabase.service');

async function processAudio(req, res) {
  const { meetingId } = req.params;

  try {
    const meeting = await Meeting.findById(meetingId);
    if (!meeting) return res.status(404).json({ error: 'Meeting not found' });

    // Step 1: Transcribe
    const { transcript, utterances, duration } = await transcribeAudio(req.file.path);
    
    // Step 2: Extract insights with AI
    const insights = await extractMeetingInsights(transcript);

    // Step 3: Update MongoDB
    await Meeting.findByIdAndUpdate(meetingId, {
      rawTranscript: transcript,
      duration,
      title: insights.title,
      summary: insights.summary,
      participants: insights.participants,
      decisions: insights.decisions,
      actionItems: insights.actionItems,
      topics: insights.topics,
      status: 'ready'
    });

    // Step 4: Chunk and embed for memory search
    await storeEmbeddings(meetingId, req.user ? req.user.id : 'unknown', transcript, insights);

    res.json({ success: true, insights });

  } catch (error) {
    await Meeting.findByIdAndUpdate(meetingId, { status: 'error' });
    res.status(500).json({ error: error.message });
  }
}

async function storeEmbeddings(meetingId, userId, transcript, insights) {
  const chunks = [];

  // Chunk transcript every ~200 words
  const words = transcript.split(' ');
  for (let i = 0; i < words.length; i += 200) {
    chunks.push({
      content: words.slice(i, i + 200).join(' '),
      chunk_type: 'transcript'
    });
  }

  // Also embed each decision and action item separately
  if (insights.decisions) {
    insights.decisions.forEach(d => chunks.push({ content: d, chunk_type: 'decision' }));
  }
  if (insights.actionItems) {
    insights.actionItems.forEach(a => chunks.push({ content: a.text, chunk_type: 'action' }));
  }

  // Generate embeddings and store in Supabase
  for (const chunk of chunks) {
    const embedding = await generateEmbedding(chunk.content);
    await supabase.from('meeting_chunks').insert({
      meeting_id: meetingId,
      user_id: userId,
      content: chunk.content,
      chunk_type: chunk.chunk_type,
      embedding
    });
  }
}

module.exports = { processAudio };
