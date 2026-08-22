import { useState } from "react";
import { CheckCircle, ChevronRight, ChevronLeft, RotateCcw, Globe } from "lucide-react";

type Lang = "en" | "hi";

const translations: Record<Lang, { title: string; sub: string; submit: string; restart: string; result: string; disclaimer: string }> = {
  en: {
    title: "WELLNESS SELF-ASSESSMENT",
    sub: "Voluntary & Confidential · Results visible only to your assigned welfare officer",
    submit: "SUBMIT ASSESSMENT",
    restart: "START AGAIN",
    result: "YOUR WELLNESS SCORE",
    disclaimer: "This assessment is for welfare support only and has no bearing on your service record, promotions, or disciplinary proceedings.",
  },
  hi: {
    title: "स्वास्थ्य स्व-मूल्यांकन",
    sub: "स्वैच्छिक और गोपनीय · परिणाम केवल आपके कल्याण अधिकारी को दिखेंगे",
    submit: "मूल्यांकन जमा करें",
    restart: "फिर से शुरू करें",
    result: "आपका स्वास्थ्य स्कोर",
    disclaimer: "यह मूल्यांकन केवल कल्याण सहायता के लिए है और आपकी सेवा रिकॉर्ड, पदोन्नति या अनुशासनात्मक कार्यवाही से इसका कोई संबंध नहीं है।",
  },
};

interface Question {
  id: string;
  category: string;
  text: { en: string; hi: string };
  options: { label: { en: string; hi: string }; score: number }[];
  icon: string;
}

const questions: Question[] = [
  {
    id: "sleep",
    category: "Sleep Quality",
    icon: "🌙",
    text: { en: "How would you rate your sleep quality over the last 7 days?", hi: "पिछले 7 दिनों में आपकी नींद की गुणवत्ता कैसी रही?" },
    options: [
      { label: { en: "Excellent — 7+ hours, feel rested", hi: "उत्कृष्ट — 7+ घंटे, तरोताजा" }, score: 10 },
      { label: { en: "Good — 6–7 hours, mostly rested", hi: "अच्छा — 6–7 घंटे, अधिकतर आराम" }, score: 7 },
      { label: { en: "Fair — 5–6 hours, some fatigue", hi: "ठीक — 5–6 घंटे, कुछ थकान" }, score: 4 },
      { label: { en: "Poor — Under 5 hours, very fatigued", hi: "खराब — 5 घंटे से कम, बहुत थकान" }, score: 1 },
    ],
  },
  {
    id: "stress",
    category: "Stress Level",
    icon: "⚡",
    text: { en: "How much stress or pressure have you experienced this week?", hi: "इस सप्ताह आपने कितना तनाव या दबाव महसूस किया?" },
    options: [
      { label: { en: "Minimal — managing well", hi: "न्यूनतम — अच्छे से संभाल रहा/रही हूँ" }, score: 10 },
      { label: { en: "Moderate — somewhat manageable", hi: "मध्यम — कुछ हद तक संभालने योग्य" }, score: 6 },
      { label: { en: "High — affecting performance", hi: "अधिक — प्रदर्शन प्रभावित हो रहा है" }, score: 3 },
      { label: { en: "Overwhelming — unable to cope", hi: "अत्यधिक — सामना करने में असमर्थ" }, score: 0 },
    ],
  },
  {
    id: "energy",
    category: "Energy & Vitality",
    icon: "🔋",
    text: { en: "How is your energy level and physical vitality currently?", hi: "वर्तमान में आपकी ऊर्जा और शारीरिक स्वास्थ्य कैसा है?" },
    options: [
      { label: { en: "High energy — active and alert", hi: "उच्च ऊर्जा — सक्रिय और सतर्क" }, score: 10 },
      { label: { en: "Adequate — getting through duties", hi: "पर्याप्त — कर्तव्य निभा रहा/रही हूँ" }, score: 6 },
      { label: { en: "Low — struggling with daily tasks", hi: "कम — दैनिक कार्यों में कठिनाई" }, score: 3 },
      { label: { en: "Exhausted — need rest urgently", hi: "थका हुआ — तुरंत आराम चाहिए" }, score: 0 },
    ],
  },
  {
    id: "nutrition",
    category: "Nutrition & Meals",
    icon: "🍱",
    text: { en: "How regular and adequate have your meals been this week?", hi: "इस सप्ताह आपके भोजन का समय और मात्रा कैसी रही?" },
    options: [
      { label: { en: "3 proper meals daily", hi: "रोज 3 उचित भोजन" }, score: 10 },
      { label: { en: "2 meals, sometimes skipping", hi: "2 भोजन, कभी-कभी छोड़ना" }, score: 6 },
      { label: { en: "Irregular, often skipping", hi: "अनियमित, अक्सर छोड़ना" }, score: 3 },
      { label: { en: "Eating very little, poor appetite", hi: "बहुत कम खाना, भूख नहीं" }, score: 0 },
    ],
  },
  {
    id: "activity",
    category: "Physical Activity",
    icon: "🏃",
    text: { en: "How much physical exercise or activity have you done beyond duty?", hi: "ड्यूटी के अलावा कितना व्यायाम या शारीरिक गतिविधि की?" },
    options: [
      { label: { en: "Daily exercise, 30+ minutes", hi: "रोज 30+ मिनट व्यायाम" }, score: 10 },
      { label: { en: "3–4 times this week", hi: "इस सप्ताह 3–4 बार" }, score: 7 },
      { label: { en: "Once or twice", hi: "एक या दो बार" }, score: 4 },
      { label: { en: "None — no time or energy", hi: "कोई नहीं — समय या ऊर्जा नहीं" }, score: 1 },
    ],
  },
  {
    id: "social",
    category: "Family & Social Connection",
    icon: "👨‍👩‍👦",
    text: { en: "How connected do you feel to your family and loved ones?", hi: "आप अपने परिवार और प्रियजनों से कितना जुड़ा/जुड़ी महसूस करते/करती हैं?" },
    options: [
      { label: { en: "Regular contact, feel supported", hi: "नियमित संपर्क, सहारा मिलता है" }, score: 10 },
      { label: { en: "Occasional contact, somewhat disconnected", hi: "कभी-कभी संपर्क, कुछ दूरी" }, score: 6 },
      { label: { en: "Rare contact, feel isolated", hi: "दुर्लभ संपर्क, अकेला/अकेली महसूस" }, score: 3 },
      { label: { en: "No contact, feel very lonely", hi: "कोई संपर्क नहीं, बहुत अकेलापन" }, score: 0 },
    ],
  },
  {
    id: "workload",
    category: "Workload & Leave",
    icon: "📋",
    text: { en: "How manageable is your current workload and duty schedule?", hi: "आपका वर्तमान कार्यभार और ड्यूटी शेड्यूल कितना प्रबंधनीय है?" },
    options: [
      { label: { en: "Balanced — adequate rest between duties", hi: "संतुलित — ड्यूटी के बीच पर्याप्त आराम" }, score: 10 },
      { label: { en: "Heavy but coping", hi: "भारी लेकिन संभाल रहा/रही हूँ" }, score: 6 },
      { label: { en: "Overloaded, no leave approved", hi: "अत्यधिक, कोई छुट्टी मंजूर नहीं" }, score: 3 },
      { label: { en: "Unsustainable, leave denied repeatedly", hi: "असहनीय, बार-बार छुट्टी अस्वीकृत" }, score: 0 },
    ],
  },
  {
    id: "mood",
    category: "Emotional Well-being",
    icon: "💙",
    text: { en: "How would you describe your overall emotional state this week?", hi: "इस सप्ताह आपकी समग्र भावनात्मक स्थिति कैसी रही?" },
    options: [
      { label: { en: "Positive — motivated and hopeful", hi: "सकारात्मक — प्रेरित और आशावादी" }, score: 10 },
      { label: { en: "Neutral — day-to-day is okay", hi: "तटस्थ — दिन-प्रतिदिन ठीक है" }, score: 6 },
      { label: { en: "Low — feeling down or anxious", hi: "निम्न — उदास या चिंतित महसूस" }, score: 3 },
      { label: { en: "Very low — hopeless or distressed", hi: "बहुत निम्न — निराश या व्यथित" }, score: 0 },
    ],
  },
];

function getResultBand(score: number): { label: string; color: string; bg: string; border: string; advice: string } {
  if (score >= 75) return { label: "GOOD WELLNESS", color: "#3ea891", bg: "#081418", border: "#0e2a30", advice: "You are managing well. Keep maintaining your healthy routines. Reach out anytime you need support." };
  if (score >= 50) return { label: "MODERATE CONCERN", color: "#f0b55a", bg: "#1a1008", border: "#3a2010", advice: "Some areas need attention. A voluntary check-in with your welfare officer is recommended within the next 2 weeks." };
  if (score >= 25) return { label: "ELEVATED RISK", color: "#e07040", bg: "#1a1008", border: "#3a2010", advice: "Multiple stress indicators detected. A welfare counseling session has been recommended. You are not alone — support is available." };
  return { label: "IMMEDIATE SUPPORT NEEDED", color: "#e74c3c", bg: "#1a0808", border: "#3a1010", advice: "Your responses indicate you may be in significant distress. Your welfare officer has been notified for immediate, confidential support. Helpline: 1800-11-0031." };
}

export default function SelfAssessment() {
  const [lang, setLang] = useState<Lang>("en");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const t = translations[lang];
  const q = questions[current];
  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const maxScore = questions.length * 10;
  const pctScore = Math.round((totalScore / maxScore) * 100);
  const result = getResultBand(pctScore);

  const handleAnswer = (score: number) => {
    setAnswers((prev) => ({ ...prev, [q.id]: score }));
  };

  const canNext = answers[q.id] !== undefined;
  const isLast = current === questions.length - 1;

  if (submitted) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="font-display font-bold" style={{ fontSize: 24, color: "#e8edf5", letterSpacing: "0.04em" }}>
              {t.result}
            </div>
            <div className="text-sm mt-1" style={{ color: "#4a5a6b" }}>{t.sub}</div>
          </div>
          <button onClick={() => setLang(lang === "en" ? "hi" : "en")} className="flex items-center gap-2 px-3 py-1.5 rounded text-xs" style={{ background: "#0d1525", border: "1px solid #1e2d42", color: "#5aaaf0" }}>
            <Globe size={13} /> {lang === "en" ? "हिंदी" : "English"}
          </button>
        </div>

        {/* Score display */}
        <div className="rounded-xl p-8 mb-6 text-center" style={{ background: result.bg, border: `2px solid ${result.border}` }}>
          <div style={{ fontSize: 72, fontFamily: "var(--font-display)", fontWeight: 700, color: result.color, lineHeight: 1 }}>
            {pctScore}
          </div>
          <div className="font-display font-semibold mt-1 tracking-widest text-sm" style={{ color: result.color, letterSpacing: "0.15em" }}>
            / 100 · {result.label}
          </div>
          <div className="mt-6 text-sm leading-relaxed" style={{ color: "#8899aa" }}>
            {result.advice}
          </div>
        </div>

        {/* Per-category breakdown */}
        <div className="rounded-xl p-5 mb-5" style={{ background: "#0d1525", border: "1px solid #1e2d42" }}>
          <div className="font-display font-semibold text-xs tracking-widest mb-4" style={{ color: "#4a5a6b", letterSpacing: "0.12em" }}>
            CATEGORY BREAKDOWN
          </div>
          <div className="flex flex-col gap-3">
            {questions.map((q) => {
              const val = answers[q.id] ?? 0;
              const pct = (val / 10) * 100;
              return (
                <div key={q.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm" style={{ color: "#8899aa" }}>
                      {q.icon} {q.category}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: val >= 7 ? "#3ea891" : val >= 4 ? "#f0b55a" : "#e74c3c" }}>
                      {val}/10
                    </span>
                  </div>
                  <div className="rounded-full" style={{ height: 5, background: "#131e30" }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        background: val >= 7 ? "#3ea891" : val >= 4 ? "#f0b55a" : "#e74c3c",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="px-4 py-3 rounded-lg text-xs leading-relaxed mb-4" style={{ background: "#080e18", border: "1px solid #1a2840", color: "#3a4a5a" }}>
          🔒 {t.disclaimer}
        </div>

        <button
          onClick={() => { setAnswers({}); setCurrent(0); setSubmitted(false); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded font-display font-semibold text-xs tracking-widest"
          style={{ background: "#0d1525", border: "1px solid #1e2d42", color: "#4a5a6b", letterSpacing: "0.1em" }}
        >
          <RotateCcw size={13} /> {t.restart}
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-7 flex items-start justify-between">
        <div>
          <div className="font-display font-bold" style={{ fontSize: 24, color: "#e8edf5", letterSpacing: "0.04em" }}>
            {t.title}
          </div>
          <div className="text-sm mt-1" style={{ color: "#4a5a6b" }}>{t.sub}</div>
        </div>
        <button
          onClick={() => setLang(lang === "en" ? "hi" : "en")}
          className="flex items-center gap-2 px-3 py-1.5 rounded text-xs transition-colors"
          style={{ background: "#0d1525", border: "1px solid #1e2d42", color: "#5aaaf0" }}
        >
          <Globe size={13} /> {lang === "en" ? "हिंदी" : "English"}
        </button>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs mb-2" style={{ color: "#4a5a6b", fontFamily: "var(--font-mono)" }}>
          <span>QUESTION {current + 1} OF {questions.length}</span>
          <span>{Math.round(((current) / questions.length) * 100)}% COMPLETE</span>
        </div>
        <div className="rounded-full" style={{ height: 4, background: "#131e30" }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${(current / questions.length) * 100}%`, background: "linear-gradient(90deg, #c8a84b, #5aaaf0)" }}
          />
        </div>
        {/* Step dots */}
        <div className="flex gap-1 mt-2">
          {questions.map((_, i) => (
            <div
              key={i}
              className="flex-1 h-1 rounded-full transition-all"
              style={{
                background: answers[questions[i].id] !== undefined ? "#3ea891" : i === current ? "#c8a84b" : "#1e2d42",
              }}
            />
          ))}
        </div>
      </div>

      {/* Question card */}
      <div className="rounded-xl p-6 mb-4" style={{ background: "#0d1525", border: "1px solid #1e2d42" }}>
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontSize: 22 }}>{q.icon}</span>
          <span className="font-display font-semibold text-xs tracking-widest" style={{ color: "#4a5a6b", letterSpacing: "0.12em" }}>
            {q.category.toUpperCase()}
          </span>
        </div>
        <div className="text-base font-semibold mb-6 leading-relaxed" style={{ color: "#c8dff5" }}>
          {q.text[lang]}
        </div>

        <div className="flex flex-col gap-2.5">
          {q.options.map((opt, i) => {
            const selected = answers[q.id] === opt.score;
            return (
              <button
                key={i}
                onClick={() => handleAnswer(opt.score)}
                className="flex items-center gap-3 w-full text-left px-4 py-3.5 rounded-lg transition-all duration-150"
                style={{
                  background: selected ? "#0c2540" : "#080f1e",
                  border: `1px solid ${selected ? "#c8a84b" : "#1e2d42"}`,
                  color: selected ? "#d8c87e" : "#6a7e94",
                }}
              >
                <div
                  className="flex items-center justify-center rounded-full shrink-0"
                  style={{
                    width: 22,
                    height: 22,
                    border: `1.5px solid ${selected ? "#c8a84b" : "#2a3a4a"}`,
                    background: selected ? "#c8a84b18" : "transparent",
                  }}
                >
                  {selected && <CheckCircle size={13} color="#c8a84b" />}
                </div>
                <span className="text-sm">{opt.label[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        {current > 0 && (
          <button
            onClick={() => setCurrent((c) => c - 1)}
            className="flex items-center gap-2 px-4 py-2.5 rounded font-display font-semibold text-xs tracking-widest"
            style={{ background: "#0d1525", border: "1px solid #1e2d42", color: "#4a5a6b", letterSpacing: "0.1em" }}
          >
            <ChevronLeft size={14} /> BACK
          </button>
        )}
        <div className="flex-1" />
        {!isLast ? (
          <button
            onClick={() => canNext && setCurrent((c) => c + 1)}
            className="flex items-center gap-2 px-5 py-2.5 rounded font-display font-bold text-xs tracking-widest transition-all"
            style={{
              background: canNext ? "#0c2540" : "#0a1020",
              border: `1px solid ${canNext ? "#c8a84b" : "#1e2d42"}`,
              color: canNext ? "#d8c87e" : "#2a3a4a",
              letterSpacing: "0.1em",
              cursor: canNext ? "pointer" : "not-allowed",
            }}
          >
            NEXT <ChevronRight size={14} />
          </button>
        ) : (
          <button
            onClick={() => canNext && setSubmitted(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded font-display font-bold text-xs tracking-widest transition-all"
            style={{
              background: canNext ? "#1a3a0a" : "#0a1020",
              border: `1px solid ${canNext ? "#3ea891" : "#1e2d42"}`,
              color: canNext ? "#3ea891" : "#2a3a4a",
              letterSpacing: "0.1em",
              cursor: canNext ? "pointer" : "not-allowed",
            }}
          >
            {t.submit} <CheckCircle size={14} />
          </button>
        )}
      </div>

      {/* Privacy note */}
      <div className="mt-5 text-xs leading-relaxed" style={{ color: "#2a3a4a" }}>
        🔒 {t.disclaimer}
      </div>
    </div>
  );
}
