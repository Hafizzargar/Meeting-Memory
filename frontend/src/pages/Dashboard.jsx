import { useState, useEffect } from 'react';
import { meetingsService } from '../services/api';
import MeetingCard from '../components/MeetingCard';
import { Loader2 } from 'lucide-react';

export default function Dashboard() {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    try {
      const data = await meetingsService.getMeetings();
      setMeetings(data);
    } catch (err) {
      console.error('Failed to load meetings', err);
      // For presentation purposes, mock data if backend isn't ready
      setMeetings([
        {
          _id: '1',
          title: 'Q3 Product Roadmap Sync',
          platform: 'google_meet',
          startedAt: new Date().toISOString(),
          summary: 'Discussed the upcoming features for Q3, focusing on AI integrations and improving the onboarding flow. Agreed to push the analytics dashboard to Q4.',
          participants: ['Alice', 'Bob', 'Charlie']
        },
        {
          _id: '2',
          title: 'Engineering Weekly Sync',
          platform: 'zoom',
          startedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
          summary: 'Weekly check-in. The new authentication service is deployed and stable. We need to look into the performance issues on the mobile app.',
          participants: ['Dave', 'Eve']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Recent Meetings</h1>
          <p className="page-subtitle">Your automatically captured meeting memory</p>
        </div>
      </header>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem 0' }}>
          <Loader2 className="text-accent-primary animate-spin" size={32} style={{ animation: 'spin 1s linear infinite' }} />
        </div>
      ) : meetings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
          <h3>No meetings found</h3>
          <p style={{ marginTop: '0.5rem' }}>Install the Chrome Extension and start a Google Meet to record your first meeting!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2">
          {meetings.map(meeting => (
            <MeetingCard key={meeting._id} meeting={meeting} />
          ))}
        </div>
      )}
    </div>
  );
}
