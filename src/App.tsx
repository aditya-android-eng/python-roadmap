import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  ExternalLink, 
  Code, 
  Database, 
  BookOpen, 
  Wrench, 
  FileSpreadsheet,
  Copy
} from 'lucide-react';
import { roadmapData, Phase, Skill, Tag, Resource } from './data';

type Track = 'da' | 'ds';

export default function App() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['p1']));
  const [track, setTrack] = useState<Track>('da');
  const [toast, setToast] = useState<string | null>(null);

  // Calculate progress
  const visibleSkills = roadmapData.flatMap(p => 
    p.skills.filter(s => s.track === 'both' || s.track === track)
  );
  const totalSkills = visibleSkills.length;
  const completedCount = visibleSkills.filter(s => completed.has(s.id)).length;
  const progressPercent = totalSkills === 0 ? 0 : Math.round((completedCount / totalSkills) * 100);

  const togglePhase = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSkill = (id: string) => {
    setCompleted(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const copyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setToast('Prompt copied to clipboard!');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans pb-20">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium z-50 animate-in fade-in slide-in-from-bottom-4">
          {toast}
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* Header & Progress */}
        <header className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            Python for Data Analysts & Scientists
          </h1>
          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            A six-phase roadmap from beginner to job-ready in ~5–6 months at 1–2 hours per day.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
            <div className="flex-1">
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-emerald-600 transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium">
                {completedCount} of {totalSkills} skills completed ({progressPercent}%)
              </div>
            </div>
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs font-medium text-gray-600 whitespace-nowrap self-start sm:self-auto">
              Data {track === 'da' ? 'Analyst' : 'Scientist'} Path
            </div>
          </div>
        </header>

        {/* Roadmap Phases */}
        <div className="space-y-4">
          {roadmapData.map((phase) => (
            <PhaseSection 
              key={phase.id}
              phase={phase}
              isExpanded={expanded.has(phase.id)}
              onToggle={() => togglePhase(phase.id)}
              track={track}
              completed={completed}
              onToggleSkill={toggleSkill}
              onCopyPrompt={copyPrompt}
              onTrackChange={setTrack}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PhaseSection({ 
  phase, 
  isExpanded, 
  onToggle, 
  track, 
  completed, 
  onToggleSkill,
  onCopyPrompt,
  onTrackChange
}: { 
  phase: Phase; 
  isExpanded: boolean; 
  onToggle: () => void;
  track: Track;
  completed: Set<string>;
  onToggleSkill: (id: string) => void;
  onCopyPrompt: (prompt: string) => void;
  onTrackChange: (track: Track) => void;
}) {
  const visibleSkills = phase.skills.filter(s => s.track === 'both' || s.track === track);
  if (visibleSkills.length === 0) return null;

  const isPhase4 = phase.id === 'p4';

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all">
      {/* Phase Header */}
      <button 
        onClick={onToggle}
        className="w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 hover:bg-gray-50 transition-colors text-left"
      >
        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold text-sm sm:text-base shrink-0 ${phase.colorTheme.bg} ${phase.colorTheme.text}`}>
          {phase.num}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm sm:text-base font-semibold text-gray-900 truncate">
            {phase.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 truncate mt-0.5">
            {phase.sub}
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className={`hidden sm:inline-flex text-xs px-2.5 py-1 rounded-full font-medium ${phase.colorTheme.bg} ${phase.colorTheme.text}`}>
            {phase.weeks}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </button>

      {/* Phase Body */}
      {isExpanded && (
        <div className="border-t border-gray-200 bg-white">
          {phase.note && (
            <div className="px-4 py-3 bg-gray-50/80 border-b border-gray-200 text-xs sm:text-sm text-gray-600 leading-relaxed">
              {phase.note}
            </div>
          )}

          {/* Track Selector (Only in Phase 4) */}
          {isPhase4 && (
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
              <div className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">
                Adjust depth for your target role
              </div>
              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => onTrackChange('da')}
                  className={`text-xs sm:text-sm px-3 py-1.5 rounded-lg border transition-colors font-medium ${
                    track === 'da' 
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Data Analyst (lighter ML)
                </button>
                <button 
                  onClick={() => onTrackChange('ds')}
                  className={`text-xs sm:text-sm px-3 py-1.5 rounded-lg border transition-colors font-medium ${
                    track === 'ds' 
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Data Scientist (deeper ML)
                </button>
              </div>
            </div>
          )}

          {/* Skills List */}
          <div className="divide-y divide-gray-100">
            {visibleSkills.map(skill => (
              <SkillItem 
                key={skill.id}
                skill={skill}
                isCompleted={completed.has(skill.id)}
                onToggle={() => onToggleSkill(skill.id)}
                onCopyPrompt={onCopyPrompt}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SkillItem({ 
  skill, 
  isCompleted, 
  onToggle,
  onCopyPrompt
}: { 
  skill: Skill; 
  isCompleted: boolean; 
  onToggle: () => void;
  onCopyPrompt: (prompt: string) => void;
}) {
  return (
    <div className="p-3 sm:p-4 hover:bg-gray-50/50 transition-colors group">
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Checkbox */}
        <button 
          onClick={onToggle}
          className={`mt-0.5 shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
            isCompleted 
              ? 'bg-emerald-500 border-emerald-500 text-white' 
              : 'bg-white border-gray-300 hover:border-emerald-400'
          }`}
          aria-label={`Mark ${skill.name} as completed`}
        >
          {isCompleted && <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 mb-1">
            <h3 className={`text-sm sm:text-base font-medium transition-colors ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
              {skill.name}
            </h3>
            <button 
              onClick={() => onCopyPrompt(skill.prompt)}
              className="shrink-0 self-start inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 px-2.5 py-1 rounded-md transition-colors"
              title="Copy prompt for AI"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
          </div>
          
          <p className={`text-xs sm:text-sm leading-relaxed mb-3 ${isCompleted ? 'text-gray-400' : 'text-gray-600'}`}>
            {skill.desc}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {skill.tags.map((tag, idx) => (
              <TagBadge key={idx} tag={tag} />
            ))}
          </div>

          {/* Resources Section */}
          {skill.resources && skill.resources.length > 0 && (
            <div className={`mt-3 p-3 rounded-xl border border-gray-100 bg-gray-50/80 transition-opacity ${isCompleted ? 'opacity-60' : 'opacity-100'}`}>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Practice & Projects
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {skill.resources.map((res, idx) => (
                  <ResourceLink key={idx} resource={res} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TagBadge({ tag }: { tag: Tag }) {
  const styles: Record<TagType, string> = {
    free: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    proj: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    key: 'bg-amber-50 text-amber-700 border-amber-100',
    tip: 'bg-blue-50 text-blue-700 border-blue-100',
  };

  return (
    <span className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-md border font-medium ${styles[tag.type]}`}>
      {tag.label}
    </span>
  );
}

function ResourceLink({ resource }: { resource: Resource }) {
  const getIcon = () => {
    switch (resource.type) {
      case 'practice': return <Code className="w-3.5 h-3.5" />;
      case 'project': return <Wrench className="w-3.5 h-3.5" />;
      case 'course': return <BookOpen className="w-3.5 h-3.5" />;
      case 'dataset': return <Database className="w-3.5 h-3.5" />;
      case 'tool': return <FileSpreadsheet className="w-3.5 h-3.5" />;
      default: return <ExternalLink className="w-3.5 h-3.5" />;
    }
  };

  const getStyle = () => {
    switch (resource.type) {
      case 'practice': return 'text-orange-700 bg-orange-50 hover:bg-orange-100 border-orange-100';
      case 'project': return 'text-purple-700 bg-purple-50 hover:bg-purple-100 border-purple-100';
      case 'course': return 'text-blue-700 bg-blue-50 hover:bg-blue-100 border-blue-100';
      case 'dataset': return 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border-emerald-100';
      case 'tool': return 'text-gray-700 bg-white hover:bg-gray-50 border-gray-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <a 
      href={resource.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${getStyle()}`}
    >
      {getIcon()}
      <span className="truncate">{resource.name}</span>
    </a>
  );
}
