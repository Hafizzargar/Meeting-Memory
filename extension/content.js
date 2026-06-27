let mediaRecorder = null;
let audioChunks = [];
let meetingId = null;

async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  
  mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
  audioChunks = [];

  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) audioChunks.push(e.data);
  };

  mediaRecorder.onstop = async () => {
    const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
    await uploadAudio(audioBlob);
  };

  // Create meeting record first
  const res = await fetch('http://localhost:3000/api/meetings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${await getToken()}`
    },
    body: JSON.stringify({
      platform: 'google_meet',
      title: document.title.replace(' - Google Meet', '')
    })
  });
  const { meeting } = await res.json();
  meetingId = meeting._id;

  mediaRecorder.start(5000); // collect chunks every 5 seconds
  console.log('Meeting Memory: recording started');
}

async function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
}

async function uploadAudio(audioBlob) {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'meeting.webm');

  await fetch(`http://localhost:3000/api/transcription/${meetingId}/process`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${await getToken()}` },
    body: formData
  });

  console.log('Meeting Memory: audio uploaded for processing');
}

async function getToken() {
  return new Promise(resolve => {
    chrome.storage.local.get(['authToken'], result => resolve(result.authToken));
  });
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === 'start') startRecording();
  if (msg.action === 'stop') stopRecording();
});
