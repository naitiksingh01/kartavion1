'use client';
import React, { useState } from 'react';

// ==========================================
// TRANSLATION DICTIONARY
// ==========================================
const translations = {
  en: {
    appTitle: "KARTAVYA VION",
    tagline: "Support, Not Surveillance",
    toggleView: "Switch Portal View:",
    personnelTab: "Personnel App (Mobile)",
    commanderTab: "Commander Dashboard (Web)",
    networkStatus: "Network Availability: Operational (Local Cache Active)",
    checkinTitle: "Daily Wellness Check-in",
    checkinSub: "Confidential self-assessment for personal wellness tracking.",
    stressLabel: "Perceived Stress Level (1-10)",
    sleepLabel: "Sleep Quality & Rest Hours (1-10)",
    energyLabel: "Physical Energy & Fatigue (1-10)",
    workloadLabel: "Perceived Workload Pressure (1-10)",
    heartRate: "Resting Heart Rate",
    nutrition: "Nutrition & Hydration Score",
    activity: "Daily Activity Level",
    submitBtn: "Log Daily Wellness Check-in",
    submittedMsg: "Check-in logged successfully. Encrypted & synced.",
    rewardsTitle: "Welfare Rewards & Badges",
    streakBadge: "7-Day Wellness Streak",
    pointsBadge: "1,450 Welfare Points",
    resilienceBadge: "Resilience Champion",
    commanderTitle: "Force Welfare & Readiness Dashboard",
    commanderSub: "Predictive behavioral analytics and proactive welfare triage.",
    statHighRisk: "Elevated Risk Cases",
    statAvgWorkload: "Avg Workload Index",
    statLeaveDenials: "Flagged Leave Returns",
    statForceReadiness: "Force Wellness Index",
    triageTitle: "Priority Welfare Interventions",
    operationalTitle: "Operational Pattern vs. Rest Intervals",
    personnelId: "Personnel ID",
    dutyHours: "Duty Hrs (Avg)",
    consecutiveDays: "Consecutive Days",
    leaveDenials: "Leave Denials",
    riskScore: "Risk Score",
    riskLevel: "Risk Status",
    action: "Action",
    recommendAction: "Recommend Rest / Counseling",
    modalTitle: "Welfare Intervention Protocol",
    closeModal: "Close Protocol",
    interveneSuccess: "Welfare notification dispatched securely."
  },
  hi: {
    appTitle: "कर्तव्य VION",
    tagline: "सहयोग, निगरानी नहीं",
    toggleView: "पोर्टल दृश्य बदलें:",
    personnelTab: "जवान वेलनेस ऐप (मोबाइल)",
    commanderTab: "कमांडर डैशबोर्ड (वेब)",
    networkStatus: "नेटवर्क उपलब्धता: सक्रिय (स्थानीय कैश सक्रिय)",
    checkinTitle: "दैनिक स्वास्थ्य एवं तनाव स्व-मूल्यांकन",
    checkinSub: "व्यक्तिगत कल्याण ट्रैकिंग के लिए गोपनीय स्व-रिपोर्टिंग।",
    stressLabel: "तनाव का स्तर (1-10)",
    sleepLabel: "नींद की गुणवत्ता और विश्राम (1-10)",
    energyLabel: "शारीरिक ऊर्जा और थकान (1-10)",
    workloadLabel: "कार्यभार का दबाव (1-10)",
    heartRate: "हृदय गति (Heart Rate)",
    nutrition: "पोषण एवं जलयोजन",
    activity: "दैनिक शारीरिक गतिविधि",
    submitBtn: "दैनिक चेक-इन जमा करें",
    submittedMsg: "सफलतापूर्वक दर्ज किया गया। डेटा सुरक्षित और एन्क्रिप्टेड है।",
    rewardsTitle: "कल्याण पुरस्कार एवं बैज",
    streakBadge: "7-दिवसीय निरंतरता बैज",
    pointsBadge: "1,450 वेलफेयर पॉइंट्स",
    resilienceBadge: "सहनशीलता चैंपियन",
    commanderTitle: "बल कल्याण एवं तत्परता डैशबोर्ड",
    commanderSub: "पूर्वानुमानित व्यवहार विश्लेषण एवं सक्रिय कल्याण प्रबंधन।",
    statHighRisk: "उच्च जोखिम वाले मामले",
    statAvgWorkload: "औसत कार्यभार सूचकांक",
    statLeaveDenials: "अवकाश अस्वीकृति मामले",
    statForceReadiness: "बल स्वास्थ्य सूचकांक",
    triageTitle: "प्राथमिकता कल्याण हस्तक्षेप",
    operationalTitle: "कार्य संचालन पैटर्न बनाम विश्राम अंतराल",
    personnelId: "कार्मिक आईडी",
    dutyHours: "ड्यूटी घंटे (औसत)",
    consecutiveDays: "लगातार कार्य दिवस",
    leaveDenials: "छुट्टी अस्वीकृति",
    riskScore: "जोखिम स्कोर",
    riskLevel: "जोखिम स्थिति",
    action: "कार्रवाई",
    recommendAction: "विश्राम / परामर्श की सिफारिश करें",
    modalTitle: "कल्याण हस्तक्षेप प्रोटोकॉल",
    closeModal: "प्रोटोकॉल बंद करें",
    interveneSuccess: "कल्याण परामर्श सूचना सुरक्षित रूप से भेज दी गई।"
  }
};

// ==========================================
// MOCK BACKEND DATA
// ==========================================
const initialPersonnelData = [
  {
    record_id: "REC-901",
    personnel_id: "CAPF-8402",
    duty_hours: 14.5,
    consecutive_days: 19,
    rest_hours: 4.5,
    workload_index: 8.8,
    posting_status: "High-Altitude Deployment",
    leave_denials: 3,
    risk_score: 87,
    risk_level: "HIGH",
    assessment_id: "ASM-3301",
    model_version: "v2.4-Behavioral",
    date: "2026-08-22"
  },
  {
    record_id: "REC-902",
    personnel_id: "CAPF-6119",
    duty_hours: 12.0,
    consecutive_days: 14,
    rest_hours: 5.5,
    workload_index: 7.2,
    posting_status: "Counter-Insurgency Area",
    leave_denials: 2,
    risk_score: 68,
    risk_level: "MEDIUM",
    assessment_id: "ASM-3302",
    model_version: "v2.4-Behavioral",
    date: "2026-08-22"
  },
  {
    record_id: "REC-903",
    personnel_id: "CAPF-4401",
    duty_hours: 8.5,
    consecutive_days: 6,
    rest_hours: 7.5,
    workload_index: 4.1,
    posting_status: "Peace Station / Training",
    leave_denials: 0,
    risk_score: 24,
    risk_level: "LOW",
    assessment_id: "ASM-3303",
    model_version: "v2.4-Behavioral",
    date: "2026-08-22"
  },
  {
    record_id: "REC-904",
    personnel_id: "CAPF-2940",
    duty_hours: 13.0,
    consecutive_days: 12,
    rest_hours: 5.0,
    workload_index: 7.9,
    posting_status: "Remote Border Outpost",
    leave_denials: 1,
    risk_score: 74,
    risk_level: "MEDIUM",
    assessment_id: "ASM-3304",
    model_version: "v2.4-Behavioral",
    date: "2026-08-22"
  }
];

export default function SmartIndiaHackathonApp() {
  const [role, setRole] = useState('personnel'); // 'personnel' | 'commander'
  const [lang, setLang] = useState('en');
  const [personnelList, setPersonnelList] = useState(initialPersonnelData);
  const [selectedPersonnel, setSelectedPersonnel] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Personnel Mobile Form State
  const [stressScore, setStressScore] = useState(6);
  const [sleepScore, setSleepScore] = useState(5);
  const [energyScore, setEnergyScore] = useState(6);
  const [workloadScore, setWorkloadScore] = useState(7);
  const [submittedCheckin, setSubmittedCheckin] = useState(false);

  const t = translations[lang];

  const handleCheckinSubmit = (e) => {
    e.preventDefault();
    setSubmittedCheckin(true);
    setToastMessage(t.submittedMsg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleIntervention = (person) => {
    setSelectedPersonnel(person);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-[#1B2A47] font-sans antialiased selection:bg-[#D4AF37] selection:text-[#1B2A47]">
      {/* ==========================================
          TOP INSTITUTIONAL NAVIGATION BAR
      ========================================== */}
      <header className="bg-[#1B2A47] text-white border-b-4 border-[#D4AF37] shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full border-2 border-[#D4AF37] bg-white flex items-center justify-center font-bold text-[#1B2A47] text-xl shadow-inner">
              🛡️
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-wider text-white">{t.appTitle}</span>
                <span className="text-xs bg-[#D4AF37] text-[#1B2A47] px-2 py-0.5 rounded font-bold uppercase tracking-wider">SIH 2026</span>
              </div>
              <p className="text-xs text-gray-300 italic font-medium">{t.tagline}[cite: 1]</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Bilingual Translator Toggle[cite: 1] */}
            <button 
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="bg-[#24375A] hover:bg-[#2e4570] text-gray-200 border border-[#D4AF37]/50 text-xs px-3 py-1.5 rounded-md font-semibold transition-all flex items-center gap-1.5 shadow-sm"
              title="Toggle Regional Language"
            >
              🌐 <span>{lang === 'en' ? 'हिन्दी (Hindi)' : 'English'}</span>
            </button>

            {/* Portal Role Switcher */}
            <div className="flex items-center bg-[#131F35] p-1 rounded-lg border border-gray-700">
              <button
                onClick={() => setRole('personnel')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                  role === 'personnel'
                    ? 'bg-[#D4AF37] text-[#1B2A47] shadow'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {t.personnelTab}
              </button>
              <button
                onClick={() => setRole('commander')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                  role === 'commander'
                    ? 'bg-[#D4AF37] text-[#1B2A47] shadow'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {t.commanderTab}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Network Status Sub-bar[cite: 1] */}
      <div className="bg-[#E2E7EC] border-b border-gray-300 text-[11px] text-gray-600 px-4 py-1.5 text-center font-medium">
        📡 {t.networkStatus}[cite: 1]
      </div>

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B2A47] text-white px-5 py-3 rounded-lg shadow-2xl border-l-4 border-[#4CAF50] flex items-center space-x-3">
          <span className="text-xl">✅</span>
          <p className="text-sm font-medium">{toastMessage}</p>
        </div>
      )}

      {/* ==========================================
          MAIN VIEW CONTAINER
      ========================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {role === 'personnel' ? (
          <PersonnelMobileView 
            t={t}
            stressScore={stressScore}
            setStressScore={setStressScore}
            sleepScore={sleepScore}
            setSleepScore={setSleepScore}
            energyScore={energyScore}
            setEnergyScore={setEnergyScore}
            workloadScore={workloadScore}
            setWorkloadScore={setWorkloadScore}
            onSubmit={handleCheckinSubmit}
            submittedCheckin={submittedCheckin}
          />
        ) : (
          <CommanderDashboardView 
            t={t}
            personnelList={personnelList}
            onSelectPersonnel={handleIntervention}
          />
        )}
      </main>

      {/* ==========================================
          WELFARE INTERVENTION MODAL
      ========================================== */}
      {selectedPersonnel && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full border-t-8 border-[#D4AF37] overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-black text-[#1B2A47]">{t.modalTitle}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Target: {selectedPersonnel.personnel_id} ({selectedPersonnel.posting_status})[cite: 1]</p>
                </div>
                <button 
                  onClick={() => setSelectedPersonnel(null)}
                  className="text-gray-400 hover:text-gray-700 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 space-y-3 bg-[#F8FAFC] p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between text-sm py-1 border-b border-gray-200">
                  <span className="font-semibold text-gray-600">Calculated Stress Score:</span>
                  <span className="font-bold text-[#D32F2F]">{selectedPersonnel.risk_score} / 100</span>
                </div>
                <div className="flex justify-between text-sm py-1 border-b border-gray-200">
                  <span className="font-semibold text-gray-600">Consecutive Days on Duty:</span>
                  <span className="font-bold text-gray-800">{selectedPersonnel.consecutive_days} Days</span>
                </div>
                <div className="flex justify-between text-sm py-1 border-b border-gray-200">
                  <span className="font-semibold text-gray-600">Leave Denials Flagged:</span>
                  <span className="font-bold text-[#D32F2F]">{selectedPersonnel.leave_denials} Consecutive Denials[cite: 1]</span>
                </div>
                <div className="flex justify-between text-sm py-1">
                  <span className="font-semibold text-gray-600">Average Rest Interval:</span>
                  <span className="font-bold text-gray-800">{selectedPersonnel.rest_hours} Hours / Day</span>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="font-bold text-sm text-[#1B2A47] mb-2">Automated Welfare Recommendations[cite: 1]:</h4>
                <ul className="text-xs space-y-2 text-gray-700 bg-amber-50/70 p-3 rounded border border-amber-200">
                  <li className="flex items-center gap-2">
                    <span>📌</span> <strong>Mandatory Rest Rotation:</strong> Grant immediate 48-hour operational stand-down.
                  </li>
                  <li className="flex items-center gap-2">
                    <span>📌</span> <strong>Confidential Counselor Session:</strong> Trigger voluntary welfare consultation.
                  </li>
                  <li className="flex items-center gap-2">
                    <span>📌</span> <strong>Workload Re-allocation:</strong> Adjust patrol route roster to balance unit load.
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedPersonnel(null)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-md border border-gray-300"
                >
                  {t.closeModal}
                </button>
                <button
                  onClick={() => {
                    setSelectedPersonnel(null);
                    setToastMessage(t.interveneSuccess);
                    setTimeout(() => setToastMessage(''), 4000);
                  }}
                  className="px-5 py-2 text-xs font-bold bg-[#1B2A47] hover:bg-[#24375A] text-[#D4AF37] rounded-md shadow"
                >
                  Confirm & Dispatch Recommendation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===================================================================
// 1. PERSONNEL MOBILE VIEW COMPONENT
// ===================================================================
function PersonnelMobileView({
  t,
  stressScore,
  setStressScore,
  sleepScore,
  setSleepScore,
  energyScore,
  setEnergyScore,
  workloadScore,
  setWorkloadScore,
  onSubmit,
  submittedCheckin
}) {
  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Header Profile Summary */}
      <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-[#1B2A47] flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Authenticated Serviceman</span>
          <h2 className="text-xl font-black text-[#1B2A47]">CAPF-8402 (Head Constable)</h2>
          <p className="text-xs text-gray-500 mt-0.5">Deployment: Northern Sector • Battalion 14[cite: 1]</p>
        </div>
        <div className="text-right">
          <span className="inline-block bg-green-100 text-green-800 font-bold text-xs px-2.5 py-1 rounded-full">
            Active Duty
          </span>
        </div>
      </div>

      {/* Holistic Wellness Real-time Widgets[cite: 1] */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 text-center">
          <span className="text-xs text-gray-500 font-semibold block">{t.heartRate}[cite: 1]</span>
          <span className="text-lg font-black text-[#1B2A47] mt-1 block">71 <span className="text-xs font-normal text-gray-400">BPM</span></span>
          <span className="text-[10px] text-green-600 font-bold">Optimal</span>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 text-center">
          <span className="text-xs text-gray-500 font-semibold block">{t.nutrition}[cite: 1]</span>
          <span className="text-lg font-black text-[#1B2A47] mt-1 block">8.5 <span className="text-xs font-normal text-gray-400">/ 10</span></span>
          <span className="text-[10px] text-green-600 font-bold">Adequate</span>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 text-center">
          <span className="text-xs text-gray-500 font-semibold block">{t.activity}[cite: 1]</span>
          <span className="text-lg font-black text-[#1B2A47] mt-1 block">14.2k <span className="text-xs font-normal text-gray-400">Steps</span></span>
          <span className="text-[10px] text-amber-600 font-bold">High Load</span>
        </div>
      </div>

      {/* Self-Reporting Assessment Card */}
      <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#D4AF37]">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-[#1B2A47]">{t.checkinTitle}</h3>
          <p className="text-xs text-gray-500">{t.checkinSub}</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          {/* Stress Slider */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <label className="text-gray-700">{t.stressLabel}</label>
              <span className={`px-2 py-0.5 rounded text-white ${stressScore > 7 ? 'bg-[#D32F2F]' : stressScore > 4 ? 'bg-[#FFC107] text-[#1B2A47]' : 'bg-[#4CAF50]'}`}>
                {stressScore} / 10
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={stressScore}
              onChange={(e) => setStressScore(Number(e.target.value))}
              className="w-full accent-[#1B2A47] h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-semibold">
              <span>Calm / Relaxed</span>
              <span>Moderate</span>
              <span>Extreme Fatigue / Stress</span>
            </div>
          </div>

          {/* Sleep Quality Slider[cite: 1] */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <label className="text-gray-700">{t.sleepLabel}[cite: 1]</label>
              <span className="bg-[#1B2A47] text-white px-2 py-0.5 rounded">{sleepScore} / 10</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={sleepScore}
              onChange={(e) => setSleepScore(Number(e.target.value))}
              className="w-full accent-[#1B2A47] h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
          </div>

          {/* Energy Level Slider */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <label className="text-gray-700">{t.energyLabel}</label>
              <span className="bg-[#1B2A47] text-white px-2 py-0.5 rounded">{energyScore} / 10</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={energyScore}
              onChange={(e) => setEnergyScore(Number(e.target.value))}
              className="w-full accent-[#1B2A47] h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
          </div>

          {/* Workload Perception Slider */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <label className="text-gray-700">{t.workloadLabel}</label>
              <span className="bg-[#1B2A47] text-white px-2 py-0.5 rounded">{workloadScore} / 10</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={workloadScore}
              onChange={(e) => setWorkloadScore(Number(e.target.value))}
              className="w-full accent-[#1B2A47] h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#1B2A47] hover:bg-[#24375A] text-[#D4AF37] font-bold py-3.5 px-4 rounded-lg shadow-md transition-all text-sm flex items-center justify-center space-x-2"
          >
            <span>🛡️</span>
            <span>{t.submitBtn}</span>
          </button>
        </form>
      </div>

      {/* Rewards & Gamification Component[cite: 1] */}
      <div className="bg-white rounded-xl shadow-md p-5 border-t-4 border-[#4CAF50]">
        <h3 className="text-base font-bold text-[#1B2A47] mb-3 flex items-center justify-between">
          <span>{t.rewardsTitle}[cite: 1]</span>
          <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded font-semibold">Tier 1 Active</span>
        </h3>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#F8FAFC] border border-gray-200 p-3 rounded-lg text-center">
            <span className="text-2xl block mb-1">🏅</span>
            <span className="text-xs font-bold text-[#1B2A47] block">{t.streakBadge}[cite: 1]</span>
            <span className="text-[10px] text-gray-500">Unbroken check-in</span>
          </div>
          <div className="bg-[#F8FAFC] border border-gray-200 p-3 rounded-lg text-center">
            <span className="text-2xl block mb-1">⭐</span>
            <span className="text-xs font-bold text-[#1B2A47] block">{t.pointsBadge}[cite: 1]</span>
            <span className="text-[10px] text-gray-500">Welfare credits</span>
          </div>
          <div className="bg-[#F8FAFC] border border-gray-200 p-3 rounded-lg text-center">
            <span className="text-2xl block mb-1">🎖️</span>
            <span className="text-xs font-bold text-[#1B2A47] block">{t.resilienceBadge}[cite: 1]</span>
            <span className="text-[10px] text-gray-500">Rest compliance</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================================================================
// 2. COMMANDER WEB DASHBOARD COMPONENT
// ===================================================================
function CommanderDashboardView({ t, personnelList, onSelectPersonnel }) {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-gray-300 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1B2A47]">{t.commanderTitle}</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">{t.commanderSub}</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-xs font-bold bg-[#1B2A47] text-white px-3 py-1.5 rounded shadow">
            Unit: 14th Battalion CAPF
          </span>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-[#D32F2F]">
          <span className="text-xs font-bold text-gray-500 uppercase">{t.statHighRisk}</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-black text-[#D32F2F]">1</span>
            <span className="text-xs bg-red-100 text-[#D32F2F] px-2 py-0.5 rounded font-bold">Action Needed</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-[#FFC107]">
          <span className="text-xs font-bold text-gray-500 uppercase">{t.statLeaveDenials}[cite: 1]</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-black text-[#1B2A47]">6</span>
            <span className="text-xs text-gray-500 font-medium">Flagged on return[cite: 1]</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-[#1B2A47]">
          <span className="text-xs font-bold text-gray-500 uppercase">{t.statAvgWorkload}</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-black text-[#1B2A47]">7.1 <span className="text-sm font-normal text-gray-400">/ 10</span></span>
            <span className="text-xs text-amber-600 font-bold">+12% this week</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-[#4CAF50]">
          <span className="text-xs font-bold text-gray-500 uppercase">{t.statForceReadiness}</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-black text-[#4CAF50]">82.4%</span>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">Resilient</span>
          </div>
        </div>
      </div>

      {/* Operational Analytics & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Pure Visualization (No External Dependency Bottlenecks on Vercel) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-base text-[#1B2A47]">{t.operationalTitle}</h3>
              <p className="text-xs text-gray-500">Correlation of duty hours, rest intervals, and fatigue probability</p>
            </div>
            <span className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded font-semibold border">Last 7 Days</span>
          </div>

          <div className="w-full h-56 bg-[#F8FAFC] rounded-lg border border-gray-200 p-4 relative flex flex-col justify-end">
            {/* SVG Trendlines */}
            <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4" />

              {/* Duty Hours Curve (Navy) */}
              <polyline
                fill="none"
                stroke="#1B2A47"
                strokeWidth="3"
                points="0,110 80,95 160,70 240,40 320,35 400,60 500,45"
              />

              {/* Workload Index Curve (Gold) */}
              <polyline
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2.5"
                strokeDasharray="2"
                points="0,130 80,110 160,85 240,55 320,40 400,75 500,50"
              />

              {/* Rest Hours Curve (Green) */}
              <polyline
                fill="none"
                stroke="#4CAF50"
                strokeWidth="2"
                points="0,40 80,50 160,75 240,110 320,120 400,90 500,105"
              />
            </svg>

            {/* Chart Legend */}
            <div className="flex justify-center space-x-6 text-[11px] font-bold mt-2 pt-2 border-t border-gray-200">
              <span className="flex items-center gap-1.5 text-[#1B2A47]">
                <span className="w-3 h-1 bg-[#1B2A47] inline-block rounded"></span> Duty Hours (Daily)
              </span>
              <span className="flex items-center gap-1.5 text-[#B8972E]">
                <span className="w-3 h-1 bg-[#D4AF37] inline-block rounded"></span> Workload Index
              </span>
              <span className="flex items-center gap-1.5 text-[#4CAF50]">
                <span className="w-3 h-1 bg-[#4CAF50] inline-block rounded"></span> Rest Intervals
              </span>
            </div>
          </div>
        </div>

        {/* Ethical Safeguard Notice Card */}
        <div className="bg-[#1B2A47] text-white p-6 rounded-xl shadow-sm flex flex-col justify-between border-t-4 border-[#D4AF37]">
          <div>
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm mb-2">
              <span>⚖️</span>
              <span>Support, Not Surveillance Protocol[cite: 1]</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              All psychological and self-reported wellness evaluations are encrypted under strict role-based access control. Insights are legally bound to proactive welfare interventions, rest scheduling, and counseling support—never disciplinary action.
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-700/80">
            <div className="flex justify-between text-[11px] text-gray-400">
              <span>Algorithmic Model:</span>
              <span className="font-semibold text-gray-200">v2.4-Behavioral (Zero-Bias)</span>
            </div>
            <div className="flex justify-between text-[11px] text-gray-400 mt-1">
              <span>Data Anonymization:</span>
              <span className="font-semibold text-[#4CAF50]">Enforced (SHA-256)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Triage & Personnel Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-200 bg-[#FAFBFD] flex justify-between items-center">
          <div>
            <h3 className="font-bold text-base text-[#1B2A47]">{t.triageTitle}</h3>
            <p className="text-xs text-gray-500">Live feed combining HRMS duty logs, check-ins, and leave patterns</p>
          </div>
          <span className="text-xs font-semibold text-gray-500">Showing {personnelList.length} Active Records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#EAEFF5] text-[#1B2A47] uppercase font-bold border-b border-gray-300">
              <tr>
                <th className="p-3.5">{t.personnelId}</th>
                <th className="p-3.5">Deployment Area</th>
                <th className="p-3.5">{t.dutyHours}</th>
                <th className="p-3.5">{t.consecutiveDays}</th>
                <th className="p-3.5">{t.leaveDenials}[cite: 1]</th>
                <th className="p-3.5">{t.riskScore}</th>
                <th className="p-3.5">{t.riskLevel}</th>
                <th className="p-3.5 text-right">{t.action}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {personnelList.map((person) => (
                <tr key={person.record_id} className="hover:bg-gray-50/80 transition-colors font-medium">
                  <td className="p-3.5 font-bold text-[#1B2A47]">{person.personnel_id}</td>
                  <td className="p-3.5 text-gray-600">{person.posting_status}[cite: 1]</td>
                  <td className="p-3.5 text-gray-700">{person.duty_hours} hrs/day</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded font-bold ${person.consecutive_days > 15 ? 'bg-red-100 text-red-700' : 'text-gray-700'}`}>
                      {person.consecutive_days} days
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded font-bold ${person.leave_denials > 1 ? 'bg-amber-100 text-amber-800' : 'text-gray-700'}`}>
                      {person.leave_denials} denied[cite: 1]
                    </span>
                  </td>
                  <td className="p-3.5 font-extrabold text-[#1B2A47]">{person.risk_score} / 100</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        person.risk_level === 'HIGH'
                          ? 'bg-red-100 text-[#D32F2F] border border-red-200'
                          : person.risk_level === 'MEDIUM'
                          ? 'bg-amber-100 text-[#B8972E] border border-amber-200'
                          : 'bg-green-100 text-[#4CAF50] border border-green-200'
                      }`}
                    >
                      {person.risk_level}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => onSelectPersonnel(person)}
                      className="bg-[#1B2A47] hover:bg-[#D4AF37] hover:text-[#1B2A47] text-[#D4AF37] text-xs px-3 py-1.5 rounded font-bold transition-all shadow-sm"
                    >
                      {t.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
