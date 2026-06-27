const { DeepgramClient } = require('@deepgram/sdk');
const fs = require('fs');

const deepgram = new DeepgramClient({ apiKey: process.env.DEEPGRAM_API_KEY });

async function transcribeAudio(audioFilePath) {
  const audioStream = fs.createReadStream(audioFilePath);

  const response = await deepgram.listen.v1.media.transcribeFile(
    audioStream,
    {
      model: 'nova-2',
      smart_format: true,
      diarize: true,
      punctuate: true,
      paragraphs: true,
      utterances: true
    }
  );

  const words = response.results.channels[0].alternatives[0].words;
  const utterances = response.results.utterances;

  // Build speaker-labeled transcript
  const transcript = utterances.map(u =>
    `Speaker ${u.speaker}: ${u.transcript}`
  ).join('\n');

  return {
    transcript,
    words,
    utterances,
    duration: result.metadata.duration
  };
}

module.exports = { transcribeAudio };
