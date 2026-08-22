import { useState } from "react";
import { Star, Award, Zap, Shield, Heart, TrendingUp, CheckCircle, Lock } from "lucide-react";

interface Badge {
  id: string;
  name: string;
  nameHi: string;
  desc: string;
  descHi: string;
  icon: React.ReactNode;
  earned: boolean;
  earnedDate?: string;
  points: number;
  category: string;
  rarity: "common" | "rare" | "elite";
}

const badges: Badge[] = [
  {
    id: "consistent-checkin",
    name: "Duty of Self",
    nameHi: "स्वयं का कर्तव्य",
    desc: "Completed 7 consecutive daily check-ins",
    descHi: "7 लगातार दैनिक चेक-इन पूरे किए",
    icon: <CheckCircle size={22} />,
    earned: true,
    earnedDate: "18 Aug 2026",
    points: 50,
    category: "Consistency",
    rarity: "common",
  },
  {
    id: "sleep-warrior",
    name: "Rest & Resilience",
    nameHi: "विश्राम और लचीलापन",
    desc: "Maintained sleep score above 7 for 14 days",
    descHi: "14 दिनों तक नींद स्कोर 7 से ऊपर रखा",
    icon: <Star size={22} />,
    earned: true,
    earnedDate: "15 Aug 2026",
    points: 100,
    category: "Sleep",
    rarity: "rare",
  },
  {
    id: "stress-managed",
    name: "Steady Under Fire",
    nameHi: "दबाव में स्थिर",
    desc: "Maintained low stress score during high-ops week",
    descHi: "उच्च ऑपरेशन सप्ताह में कम तनाव स्कोर बनाए रखा",
    icon: <Shield size={22} />,
    earned: true,
    earnedDate: "20 Aug 2026",
    points: 150,
    category: "Resilience",
    rarity: "elite",
  },
  {
    id: "active-duty",
    name: "Force Fit",
    nameHi: "बल तंदुरुस्त",
    desc: "Logged physical activity for 21 out of 30 days",
    descHi: "30 में से 21 दिन शारीरिक गतिविधि दर्ज की",
    icon: <Zap size={22} />,
    earned: true,
    earnedDate: "10 Aug 2026",
    points: 75,
    category: "Activity",
    rarity: "common",
  },
  {
    id: "welfare-seeker",
    name: "Brave Heart",
    nameHi: "बहादुर दिल",
    desc: "Voluntarily attended a welfare counseling session",
    descHi: "स्वेच्छा से कल्याण परामर्श सत्र में भाग लिया",
    icon: <Heart size={22} />,
    earned: false,
    points: 200,
    category: "Welfare",
    rarity: "elite",
  },
  {
    id: "month-streak",
    name: "Iron Resolve",
    nameHi: "लौह संकल्प",
    desc: "Complete 30-day wellness tracking streak",
    descHi: "30 दिन का वेलनेस ट्रैकिंग स्ट्रीक पूरा करें",
    icon: <TrendingUp size={22} />,
    earned: false,
    points: 300,
    category: "Consistency",
    rarity: "elite",
  },
  {
    id: "unit-support",
    name: "Comrade's Shield",
    nameHi: "साथी की ढाल",
    desc: "Referred a colleague to welfare support",
    descHi: "किसी सहकर्मी को कल्याण सहायता के लिए रेफर किया",
    icon: <Award size={22} />,
    earned: false,
    points: 250,
    category: "Community",
    rarity: "rare",
  },
  {
    id: "assessment-complete",
    name: "Know Thyself",
    nameHi: "स्वयं को जानो",
    desc: "Completed 5 self-assessment evaluations",
    descHi: "5 स्व-मूल्यांकन पूरे किए",
    icon: <Star size={22} />,
    earned: false,
    points: 125,
    category: "Wellness",
    rarity: "rare",
  },
];

const rarityConfig = {
  common: { label: "STANDARD", color: "#7a8c5e", border: "#1a2a1a", glow: "#7a8c5e30" },
  rare: { label: "COMMENDED", color: "#5aaaf0", border: "#0e2a40", glow: "#5aaaf030" },
  elite: { label: "DISTINGUISHED", color: "#c8a84b", border: "#3a2a0a", glow: "#c8a84b30" },
};

const leaderboard = [
  { rank: 1, name: "HC Suresh Yadav", unit: "7th BSF", points: 1240, badges: 7 },
  { rank: 2, name: "SI Priya Sharma", unit: "2nd CISF", points: 1080, badges: 6 },
  { rank: 3, name: "ASI Mohan Patel", unit: "3rd SSB", points: 920, badges: 5 },
  { rank: 4, name: "Constable You", unit: "4th CRPF", points: 375, badges: 4 },
  { rank: 5, name: "Inspector Rawat", unit: "1st CISF", points: 310, badges: 3 },
];

export default function Rewards() {
  const [showHi, setShowHi] = useState(false);
  const earned = badges.filter((b) => b.earned);
  const totalPoints = earned.reduce((a, b) => a + b.points, 0);

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-7 flex items-start justify-between">
        <div>
          <div className="font-display font-bold" style={{ fontSize: 26, color: "#e8edf5", letterSpacing: "0.04em" }}>
            WELLNESS REWARDS
          </div>
          <div className="text-sm mt-1" style={{ color: "#4a5a6b" }}>
            Recognition for consistent welfare engagement — private to you
          </div>
        </div>
        <button
          onClick={() => setShowHi(!showHi)}
          className="px-3 py-1.5 rounded text-xs transition-colors"
          style={{ background: "#0d1525", border: "1px solid #1e2d42", color: "#5aaaf0" }}
        >
          {showHi ? "English" : "हिंदी"}
        </button>
      </div>

      {/* Points card + streak */}
      <div className="grid grid-cols-1 gap-4 mb-6 lg:grid-cols-3">
        <div
          className="rounded-xl p-6 lg:col-span-2"
          style={{ background: "linear-gradient(135deg, #0c1e0a 0%, #0a1820 100%)", border: "1px solid #1a3a1a" }}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="font-display font-semibold text-xs tracking-widest mb-1" style={{ color: "#4a6a4a", letterSpacing: "0.12em" }}>
                TOTAL WELLNESS POINTS
              </div>
              <div className="font-display font-bold" style={{ fontSize: 52, color: "#c8a84b", lineHeight: 1 }}>
                {totalPoints}
              </div>
              <div className="text-sm mt-2" style={{ color: "#4a5a6b" }}>
                {earned.length} of {badges.length} badges earned · Rank #4 in unit
              </div>
            </div>
            <div
              className="flex items-center justify-center rounded-full"
              style={{ width: 60, height: 60, background: "#c8a84b18", border: "2px solid #c8a84b30" }}
            >
              <Award size={28} color="#c8a84b" />
            </div>
          </div>
          <div className="mt-5 h-2 rounded-full" style={{ background: "#0a1820" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: "31%", background: "linear-gradient(90deg, #c8a84b, #7a8c5e)" }}
            />
          </div>
          <div className="flex justify-between mt-1 text-xs" style={{ color: "#3a4a5a", fontFamily: "var(--font-mono)" }}>
            <span>{totalPoints} pts</span>
            <span>1200 pts — COMMENDED rank</span>
          </div>
        </div>

        <div className="rounded-xl p-5" style={{ background: "#0d1525", border: "1px solid #1e2d42" }}>
          <div className="font-display font-semibold text-xs tracking-widest mb-4" style={{ color: "#4a5a6b", letterSpacing: "0.12em" }}>
            CURRENT STREAKS
          </div>
          {[
            { label: "Daily Check-in", days: 7, max: 30, color: "#3ea891" },
            { label: "Sleep Target", days: 14, max: 30, color: "#5aaaf0" },
            { label: "Activity Log", days: 5, max: 21, color: "#c8a84b" },
          ].map((s) => (
            <div key={s.label} className="mb-4">
              <div className="flex justify-between text-xs mb-1" style={{ color: "#6a7e94" }}>
                <span>{s.label}</span>
                <span style={{ fontFamily: "var(--font-mono)", color: s.color }}>{s.days} days</span>
              </div>
              <div className="rounded-full" style={{ height: 5, background: "#131e30" }}>
                <div className="h-full rounded-full" style={{ width: `${(s.days / s.max) * 100}%`, background: s.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Badge grid */}
        <div className="lg:col-span-2">
          <div className="font-display font-semibold text-xs tracking-widest mb-4" style={{ color: "#4a5a6b", letterSpacing: "0.12em" }}>
            BADGES & COMMENDATIONS
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {badges.map((badge) => {
              const rCfg = rarityConfig[badge.rarity];
              return (
                <div
                  key={badge.id}
                  className="rounded-xl p-4 flex flex-col items-center text-center relative transition-all"
                  style={{
                    background: badge.earned ? "#0d1525" : "#080e18",
                    border: `1px solid ${badge.earned ? rCfg.border : "#1a2535"}`,
                    boxShadow: badge.earned ? `0 0 20px ${rCfg.glow}` : "none",
                    opacity: badge.earned ? 1 : 0.5,
                  }}
                >
                  {!badge.earned && (
                    <div className="absolute top-2 right-2">
                      <Lock size={10} color="#3a4a5a" />
                    </div>
                  )}
                  <div
                    className="flex items-center justify-center rounded-full mb-3"
                    style={{
                      width: 50,
                      height: 50,
                      background: badge.earned ? `${rCfg.color}18` : "#131e30",
                      border: `1.5px solid ${badge.earned ? rCfg.color : "#1e2d42"}`,
                      color: badge.earned ? rCfg.color : "#2a3a4a",
                    }}
                  >
                    {badge.icon}
                  </div>
                  <div className="font-display font-bold text-xs mb-1 leading-tight" style={{ color: badge.earned ? "#c8dff5" : "#3a4a5a" }}>
                    {showHi ? badge.nameHi : badge.name}
                  </div>
                  <div style={{ fontSize: 10, color: badge.earned ? "#4a5a6b" : "#2a3a4a", lineHeight: 1.4 }}>
                    {showHi ? badge.descHi : badge.desc}
                  </div>
                  <div
                    className="mt-2 px-2 py-0.5 rounded font-display font-bold"
                    style={{ fontSize: 9, letterSpacing: "0.1em", color: badge.earned ? rCfg.color : "#2a3a4a", background: badge.earned ? rCfg.glow : "transparent" }}
                  >
                    {rCfg.label}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: badge.earned ? "#c8a84b" : "#2a3a4a", marginTop: 4 }}>
                    +{badge.points} pts
                  </div>
                  {badge.earnedDate && (
                    <div style={{ fontSize: 9, color: "#3a4a5a", marginTop: 2, fontFamily: "var(--font-mono)" }}>
                      {badge.earnedDate}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <div className="font-display font-semibold text-xs tracking-widest mb-4" style={{ color: "#4a5a6b", letterSpacing: "0.12em" }}>
            UNIT LEADERBOARD
          </div>
          <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #1e2d42" }}>
            {leaderboard.map((entry) => {
              const isYou = entry.name.includes("You");
              return (
                <div
                  key={entry.rank}
                  className="flex items-center gap-3 px-4 py-3.5 transition-colors"
                  style={{
                    background: isYou ? "#0c2540" : entry.rank % 2 === 0 ? "#0a1020" : "#0d1525",
                    borderBottom: "1px solid #1a2535",
                    borderLeft: isYou ? "2px solid #c8a84b" : "2px solid transparent",
                  }}
                >
                  <div
                    className="font-display font-bold shrink-0"
                    style={{
                      width: 24,
                      fontSize: 14,
                      color: entry.rank === 1 ? "#c8a84b" : entry.rank === 2 ? "#a0b0c0" : entry.rank === 3 ? "#b0804a" : "#3a4a5a",
                    }}
                  >
                    {entry.rank === 1 ? "🥇" : entry.rank === 2 ? "🥈" : entry.rank === 3 ? "🥉" : `#${entry.rank}`}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold" style={{ color: isYou ? "#d8c87e" : "#8899aa" }}>
                      {entry.name}
                    </div>
                    <div style={{ fontSize: 10, color: "#3a4a5a" }}>{entry.unit}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: isYou ? "#c8a84b" : "#5a6a7a" }}>
                      {entry.points}
                    </div>
                    <div style={{ fontSize: 10, color: "#3a4a5a" }}>{entry.badges} badges</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="mt-4 px-4 py-3 rounded-lg text-xs leading-relaxed"
            style={{ background: "#080e18", border: "1px solid #1a2840", color: "#3a4a5a" }}
          >
            Leaderboard shows only wellness engagement — not performance or rank. Participation is entirely voluntary.
          </div>
        </div>
      </div>
    </div>
  );
}
