import { Link } from 'react-router-dom';
import { Calendar, Clock, Video, Users } from 'lucide-react';

export default function MeetingCard({ meeting }) {
  const date = new Date(meeting.startedAt).toLocaleDateString(undefined, { 
    weekday: 'short', month: 'short', day: 'numeric' 
  });
  
  const time = new Date(meeting.startedAt).toLocaleTimeString(undefined, { 
    hour: '2-digit', minute: '2-digit' 
  });

  const getPlatformIcon = () => {
    switch(meeting.platform) {
      case 'google_meet': return <Video size={16} className="text-success" />;
      case 'zoom': return <Video size={16} className="text-accent-primary" />;
      default: return <Video size={16} className="text-text-muted" />;
    }
  };

  return (
    <Link to={`/meeting/${meeting._id}`} style={{ textDecoration: 'none' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: 0 }}>
            {meeting.title}
          </h3>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {getPlatformIcon()}
            {meeting.platform.replace('_', ' ')}
          </span>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {meeting.summary || 'No summary available yet...'}
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={14} />
            {date}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={14} />
            {time}
          </span>
          {meeting.participants && meeting.participants.length > 0 && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Users size={14} />
              {meeting.participants.length}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
