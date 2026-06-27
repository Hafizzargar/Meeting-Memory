import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { meetingsService } from '../services/api';
import { ArrowLeft, CheckCircle2, Circle, Clock, Users, Calendar } from 'lucide-react';

export default function MeetingDetail() {
  const { id } = useParams();
  const [meeting, setMeeting] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMeeting();
  }, [id]);

  const loadMeeting = async () => {
    try {
      const data = await meetingsService.getMeeting(id);
      setMeeting(data);
    } catch (err) {
      console.error(err);
      // Mock data for display
      setMeeting({
        _id: id,
        title: 'Q3 Product Roadmap Sync',
        platform: 'google_meet',
        startedAt: new Date().toISOString(),
        summary: 'Discussed the upcoming features for Q3, focusing on AI integrations and improving the onboarding flow. Agreed to push the analytics dashboard to Q4.',
        participants: ['Alice', 'Bob', 'Charlie'],
        decisions: [
          'Prioritize AI feature set for Q3 launch',
          'Delay analytics dashboard to Q4'
        ],
        actionItems: [
          { text: 'Draft technical spec for AI integration', assignee: 'Alice', completed: false },
          { text: 'Update Q3 marketing materials', assignee: 'Bob', completed: true }
        ],
        topics: ['AI Integration', 'Roadmap', 'Marketing']
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleAction = async (index, currentStatus) => {
    try {
      // Optmistic update
      const newMeeting = { ...meeting };
      newMeeting.actionItems[index].completed = !currentStatus;
      setMeeting(newMeeting);
      
      await meetingsService.updateActionItem(id, index, !currentStatus);
    } catch (err) {
      console.error('Failed to update', err);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;
  if (!meeting) return <div style={{ textAlign: 'center', padding: '4rem' }}>Meeting not found</div>;

  return (
    <div>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '2rem', transition: 'color 0.2s' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>
      
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="page-title" style={{ marginBottom: '1rem' }}>{meeting.title}</h1>
        <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={16}/> {new Date(meeting.startedAt).toLocaleDateString()}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={16}/> {new Date(meeting.startedAt).toLocaleTimeString()}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Users size={16}/> {meeting.participants?.join(', ')}</span>
        </div>
      </header>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>Summary</h3>
            <p style={{ color: 'var(--text-primary)', lineHeight: '1.6' }}>{meeting.summary}</p>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--accent-secondary)' }}>Decisions Made</h3>
            <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-primary)', lineHeight: '1.8' }}>
              {meeting.decisions?.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card glass">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Action Items</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {meeting.actionItems?.map((action, i) => (
                <div key={i} onClick={() => toggleAction(i, action.completed)} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', cursor: 'pointer', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', transition: 'background 0.2s' }}>
                  {action.completed ? 
                    <CheckCircle2 className="text-success" size={20} style={{ flexShrink: 0, marginTop: '2px' }} /> : 
                    <Circle className="text-text-muted" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                  }
                  <div>
                    <p style={{ margin: 0, color: action.completed ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: action.completed ? 'line-through' : 'none', lineHeight: '1.4' }}>{action.text}</p>
                    {action.assignee && <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', marginTop: '4px', display: 'block' }}>@ {action.assignee}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {meeting.topics && (
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Topics</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {meeting.topics.map((t, i) => (
                  <span key={i} style={{ background: 'var(--bg-tertiary)', padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
