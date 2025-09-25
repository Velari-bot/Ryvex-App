import React, { useState } from 'react';
import { FaPlay, FaLock, FaCrown, FaCheck, FaSpinner } from 'react-icons/fa';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export interface Tweak {
  id: string;
  title: string;
  description: string;
  category: string;
  isPro: boolean;
  isApplied?: boolean;
  risk: 'low' | 'medium' | 'high';
  filePath?: string;
}

interface TweakCardProps {
  tweak: Tweak;
  onApply: (tweakId: string) => Promise<void>;
  onUnapply?: (tweakId: string) => Promise<void>;
}

const TweakCard: React.FC<TweakCardProps> = ({ tweak, onApply, onUnapply }) => {
  const [isApplying, setIsApplying] = useState(false);
  const [isUnapplying, setIsUnapplying] = useState(false);
  const { userStatus } = useAuthStore();
  
  const canApply = !tweak.isPro || userStatus === 'PRO';
  const isLocked = tweak.isPro && userStatus === 'FREE';

  const handleApply = async () => {
    if (isLocked) {
      toast.error('This tweak requires PRO version');
      return;
    }

    if (tweak.isApplied) {
      // If already applied, unapply it
      if (onUnapply) {
        setIsUnapplying(true);
        try {
          await onUnapply(tweak.id);
        } catch (error) {
          console.error('Failed to unapply tweak:', error);
        } finally {
          setIsUnapplying(false);
        }
      }
      return;
    }

    setIsApplying(true);
    
    try {
      await onApply(tweak.id);
    } catch (error) {
      console.error('Failed to apply tweak:', error);
    } finally {
      setIsApplying(false);
    }
  };

  const getRiskBadge = (risk: string) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide";
    switch (risk) {
      case 'low': return `${baseClasses} bg-green-500/20 text-green-400 border border-green-500/30`;
      case 'medium': return `${baseClasses} bg-yellow-500/20 text-yellow-400 border border-yellow-500/30`;
      case 'high': return `${baseClasses} bg-red-500/20 text-red-400 border border-red-500/30`;
      default: return `${baseClasses} bg-gray-500/20 text-gray-400 border border-gray-500/30`;
    }
  };

  return (
    <div className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 transition-all duration-300 hover:bg-white/10 hover:border-[#00AEEF]/30 hover:shadow-lg hover:shadow-[#00AEEF]/10 hover:-translate-y-1 animate-fade-in ${
      isLocked ? 'opacity-60' : ''
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-xl font-bold text-white">{tweak.title}</h3>
            {tweak.isPro && React.createElement(FaCrown, { 
              className: "text-[#00AEEF] text-sm",
              title: "PRO feature"
            })}
            {tweak.isApplied && (
              <div className="flex items-center space-x-1 bg-green-500/20 border border-green-500/30 px-2 py-1 rounded-full">
                {React.createElement(FaCheck, { className: "text-green-400 text-xs" })}
                <span className="text-green-400 text-xs font-semibold">Applied</span>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <span 
              className={getRiskBadge(tweak.risk)}
              title={`${tweak.risk.toUpperCase()} RISK: ${
                tweak.risk === 'low' ? 'Safe to apply, minimal system impact' :
                tweak.risk === 'medium' ? 'Moderate impact, review before applying' :
                'High impact, advanced users only'
              }`}
            >
              {tweak.risk} Risk
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm mb-6 leading-relaxed">
        {tweak.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-500">
          Category: <span className="text-[#00AEEF] capitalize font-semibold">{tweak.category}</span>
        </div>
        
        <button
          onClick={handleApply}
          disabled={isApplying || isUnapplying || (isLocked && userStatus === 'FREE')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-300 ${
            isLocked
              ? 'bg-gray-600/50 text-gray-400 cursor-not-allowed border border-gray-600/50'
              : tweak.isApplied
              ? isUnapplying
                ? 'bg-orange-600/50 text-orange-400 cursor-wait border border-orange-600/50'
                : 'bg-green-600/50 hover:bg-orange-600/50 text-green-400 hover:text-orange-400 cursor-pointer border border-green-600/50 hover:border-orange-600/50 hover:shadow-lg hover:shadow-orange-600/30'
              : isApplying
              ? 'bg-[#00AEEF]/50 text-white cursor-wait border border-[#00AEEF]/50'
              : 'bg-gradient-to-r from-[#00AEEF] to-[#0077CC] hover:from-[#0099d4] hover:to-[#005599] text-white shadow-lg hover:shadow-xl hover:shadow-[#00AEEF]/30 hover:scale-105 border border-[#00AEEF]/50'
          }`}
        >
          {isLocked ? (
            <>
              {React.createElement(FaLock, { className: "text-sm" })}
              <span>PRO Only</span>
            </>
          ) : tweak.isApplied ? (
            isUnapplying ? (
              <>
                {React.createElement(FaSpinner, { className: "text-sm animate-spin" })}
                <span>Unapplying...</span>
              </>
            ) : (
              <>
                {React.createElement(FaCheck, { className: "text-sm" })}
                <span>Applied (Click to Unapply)</span>
              </>
            )
          ) : isApplying ? (
            <>
              {React.createElement(FaSpinner, { className: "text-sm animate-spin" })}
              <span>Applying...</span>
            </>
          ) : (
            <>
              {React.createElement(FaPlay, { className: "text-sm" })}
              <span>Apply</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default TweakCard;