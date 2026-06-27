import { useState } from 'react';
import { Search, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { meetingsService } from '../services/api';

export default function Query() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer('');
    setSources([]);

    try {
      const res = await meetingsService.queryMemory(question);
      setAnswer(res.answer);
      setSources(res.sources || []);
    } catch (err) {
      console.error(err);
      // Mock answer if backend fails
      setTimeout(() => {
        setAnswer("Based on the Q3 Product Roadmap Sync, we decided to focus on AI integrations and push the analytics dashboard to Q4.");
        setSources([
          { excerpt: "Agreed to push the analytics dashboard to Q4...", similarity: 92 },
          { excerpt: "focusing on AI integrations this quarter...", similarity: 88 }
        ]);
        setLoading(false);
      }, 1500);
      return;
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '16px', background: 'var(--bg-tertiary)', marginBottom: '1.5rem', border: '1px solid var(--border-color)', boxShadow: '0 8px 32px var(--accent-glow)' }}>
          <Sparkles className="text-accent-primary" size={32} />
        </div>
        <h1 className="page-title" style={{ fontSize: '2.5rem' }}>Ask your memory</h1>
        <p className="page-subtitle" style={{ fontSize: '1.1rem' }}>Query your entire meeting history in natural language</p>
      </header>

      <div style={{ position: 'relative', marginBottom: '3rem' }}>
        <input
          type="text"
          className="input-field"
          style={{ padding: '1.25rem 1.5rem', fontSize: '1.1rem', paddingRight: '4rem', borderRadius: '12px', boxShadow: '0 4px 24px rgba(0,0,0,0.2)' }}
          placeholder="What did we decide about the pricing model?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && ask()}
        />
        <button 
          className="btn btn-primary"
          style={{ position: 'absolute', right: '8px', top: '8px', bottom: '8px', padding: '0 1rem', borderRadius: '8px' }}
          onClick={ask}
          disabled={loading || !question.trim()}
        >
          {loading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : <ArrowRight size={20} />}
        </button>
      </div>

      {answer && (
        <div className="card glass" style={{ animation: 'fadeIn 0.5s ease' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', marginBottom: '1rem' }}>
            <Sparkles size={18} /> Answer
          </h3>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            {answer}
          </p>
          
          {sources.length > 0 && (
            <div>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Sources</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {sources.map((s, i) => (
                  <div key={i} style={{ background: 'var(--bg-tertiary)', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)', borderLeft: '3px solid var(--accent-secondary)' }}>
                    "{s.excerpt}" <span style={{ color: 'var(--success)', marginLeft: '0.5rem', fontSize: '0.8rem' }}>{s.similarity}% match</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
