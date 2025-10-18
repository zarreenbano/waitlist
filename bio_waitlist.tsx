import React, { useState } from 'react';
import { UserPlus, Award, Mail, Briefcase, MessageSquare, ListChecks } from 'lucide-react';

interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  role: string;
  purpose: string;
  timestamp: number;
  score: number;
  position: number;
}

const BioAdaptiveWaitlist = () => {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    purpose: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Bio-adaptive scoring algorithm
  const calculateAdaptiveScore = (
    role: string,
    purpose: string,
    timestamp: number
  ): number => {
    let score = 0;

    // Role relevance scoring (0-40 points)
    const tier1Roles = ['founder', 'ceo', 'cto', 'engineer', 'developer', 'architect'];
    const tier2Roles = ['designer', 'product', 'manager', 'lead', 'director'];
    const tier3Roles = ['analyst', 'consultant', 'researcher', 'specialist'];
    
    const roleLower = role.toLowerCase();
    
    if (tier1Roles.some(r => roleLower.includes(r))) {
      score += 40;
    } else if (tier2Roles.some(r => roleLower.includes(r))) {
      score += 30;
    } else if (tier3Roles.some(r => roleLower.includes(r))) {
      score += 20;
    } else {
      score += 10;
    }

    // Purpose quality (0-35 points)
    const purposeLength = purpose.trim().length;
    if (purposeLength > 150) score += 35;
    else if (purposeLength > 100) score += 28;
    else if (purposeLength > 60) score += 20;
    else if (purposeLength > 30) score += 12;
    else score += 5;

    // Intent keywords (0-20 points)
    const intentKeywords = [
      'build', 'launch', 'scale', 'startup', 'product', 
      'team', 'business', 'innovate', 'urgent', 'project'
    ];
    const purposeLower = purpose.toLowerCase();
    const keywordMatches = intentKeywords.filter(k => purposeLower.includes(k)).length;
    score += Math.min(keywordMatches * 3, 20);

    // Early bird advantage (0-5 points)
    const hoursElapsed = (Date.now() - timestamp) / (1000 * 60 * 60);
    score += Math.max(5 - hoursElapsed * 0.15, 0);

    return Math.round(score);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.role || !formData.purpose) {
      alert('Please fill in all fields');
      return;
    }

    const timestamp = Date.now();
    const score = calculateAdaptiveScore(formData.role, formData.purpose, timestamp);
    
    const newEntry: WaitlistEntry = {
      id: Math.random().toString(36).substring(2, 9),
      ...formData,
      timestamp,
      score,
      position: 0
    };

    const updatedEntries = [...entries, newEntry]
      .sort((a, b) => b.score - a.score)
      .map((entry, index) => ({ ...entry, position: index + 1 }));

    setEntries(updatedEntries);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#e3f6f5' }}>
      <div className="w-full max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div 
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #272343 0%, #414066 100%)' }}
          >
            <UserPlus className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-3" style={{ color: '#272343' }}>
            Join Our Waitlist
          </h1>
          <p className="text-xl" style={{ color: '#272343', opacity: 0.7 }}>
            Smart priority system with bio-adaptive algorithm
          </p>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-3xl p-10 shadow-xl mb-8" style={{ borderLeft: '6px solid #bae8e8' }}>
          <div className="space-y-6">
            
            <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: '#272343' }}>
                <Mail className="w-4 h-4" />
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 rounded-xl border-2 transition-all focus:outline-none"
                style={{ 
                  backgroundColor: '#e3f6f5',
                  borderColor: '#bae8e8',
                  color: '#272343'
                }}
                onFocus={(e) => e.target.style.borderColor = '#272343'}
                onBlur={(e) => e.target.style.borderColor = '#bae8e8'}
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: '#272343' }}>
                <Mail className="w-4 h-4" />
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-5 py-4 rounded-xl border-2 transition-all focus:outline-none"
                style={{ 
                  backgroundColor: '#e3f6f5',
                  borderColor: '#bae8e8',
                  color: '#272343'
                }}
                onFocus={(e) => e.target.style.borderColor = '#272343'}
                onBlur={(e) => e.target.style.borderColor = '#bae8e8'}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: '#272343' }}>
                <Briefcase className="w-4 h-4" />
                Professional Role
              </label>
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-5 py-4 rounded-xl border-2 transition-all focus:outline-none"
                style={{ 
                  backgroundColor: '#e3f6f5',
                  borderColor: '#bae8e8',
                  color: '#272343'
                }}
                onFocus={(e) => e.target.style.borderColor = '#272343'}
                onBlur={(e) => e.target.style.borderColor = '#bae8e8'}
                placeholder="e.g. Product Manager, Developer"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: '#272343' }}>
                <MessageSquare className="w-4 h-4" />
                What brings you here?
              </label>
              <textarea
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                rows={5}
                className="w-full px-5 py-4 rounded-xl border-2 transition-all focus:outline-none resize-none"
                style={{ 
                  backgroundColor: '#e3f6f5',
                  borderColor: '#bae8e8',
                  color: '#272343'
                }}
                onFocus={(e) => e.target.style.borderColor = '#272343'}
                onBlur={(e) => e.target.style.borderColor = '#bae8e8'}
                placeholder="Describe your use case and why early access matters to you..."
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-5 px-6 rounded-xl font-bold text-lg text-white shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: 'linear-gradient(135deg, #272343 0%, #414066 100%)' }}
            >
              Join Waitlist Now
            </button>
          </div>

          {submitted && (
            <div 
              className="mt-6 p-5 rounded-xl flex items-center gap-3"
              style={{ backgroundColor: '#bae8e8', borderLeft: '4px solid #272343' }}
            >
              <Award className="w-6 h-6 flex-shrink-0" style={{ color: '#272343' }} />
              <p className="font-semibold" style={{ color: '#272343' }}>
                Success! You're on the list. Check your queue position below.
              </p>
            </div>
          )}
        </div>

        {/* Queue Display */}
        {entries.length > 0 && (
          <div className="bg-white rounded-3xl p-10 shadow-xl" style={{ borderLeft: '6px solid #bae8e8' }}>
            <div className="flex items-center gap-3 mb-8">
              <div 
                className="p-3 rounded-xl"
                style={{ background: 'linear-gradient(135deg, #272343 0%, #414066 100%)' }}
              >
                <ListChecks className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold" style={{ color: '#272343' }}>
                Priority Queue
              </h2>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-6 rounded-2xl border-2 transition-all hover:shadow-md"
                  style={{ 
                    backgroundColor: '#e3f6f5',
                    borderColor: '#bae8e8'
                  }}
                >
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    <div 
                      className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center shadow-md"
                      style={{ background: 'linear-gradient(135deg, #272343 0%, #414066 100%)' }}
                    >
                      <span className="text-white font-bold text-xl">
                        #{entry.position}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-xl truncate" style={{ color: '#272343' }}>
                        {entry.name}
                      </p>
                      <p className="text-sm truncate mt-1" style={{ color: '#272343', opacity: 0.7 }}>
                        {entry.role}
                      </p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <div 
                      className="px-5 py-2 rounded-full font-bold text-sm"
                      style={{ backgroundColor: '#bae8e8', color: '#272343' }}
                    >
                      {entry.score} points
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div 
              className="mt-8 p-6 rounded-xl text-center"
              style={{ backgroundColor: '#bae8e8' }}
            >
              <p className="font-bold text-lg" style={{ color: '#272343' }}>
                Total Registered: {entries.length} {entries.length === 1 ? 'user' : 'users'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BioAdaptiveWaitlist;