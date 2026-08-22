export const personnel = [
  { id: "P-0091", name: "Constable Rajesh Kumar", unit: "4th Bn CRPF", rank: "Constable", posting: "J&K Sector", risk: "high", riskScore: 78, deploymentDays: 187, consecutiveDays: 23, sleepScore: 4.2, stressScore: 7.8, lastCheckin: "2026-08-21", dutyHours: 14.5 },
  { id: "P-0044", name: "HC Suresh Yadav", unit: "7th Bn BSF", rank: "Head Constable", posting: "Punjab Border", risk: "medium", riskScore: 55, deploymentDays: 112, consecutiveDays: 11, sleepScore: 5.8, stressScore: 5.4, lastCheckin: "2026-08-21", dutyHours: 11.2 },
  { id: "P-0158", name: "SI Priya Sharma", unit: "2nd Bn CISF", rank: "Sub Inspector", posting: "Delhi NCR", risk: "low", riskScore: 22, deploymentDays: 45, consecutiveDays: 5, sleepScore: 7.1, stressScore: 2.9, lastCheckin: "2026-08-21", dutyHours: 9.0 },
  { id: "P-0203", name: "Constable Amit Verma", unit: "9th Bn ITBP", rank: "Constable", posting: "Ladakh Sector", risk: "critical", riskScore: 91, deploymentDays: 214, consecutiveDays: 31, sleepScore: 3.1, stressScore: 9.2, lastCheckin: "2026-08-20", dutyHours: 16.8 },
  { id: "P-0077", name: "ASI Mohan Patel", unit: "3rd Bn SSB", rank: "Asst Sub Inspector", posting: "Nepal Border", risk: "medium", riskScore: 48, deploymentDays: 89, consecutiveDays: 9, sleepScore: 6.2, stressScore: 4.7, lastCheckin: "2026-08-21", dutyHours: 10.5 },
  { id: "P-0312", name: "Constable Ramesh Singh", unit: "6th Bn CRPF", rank: "Constable", posting: "Chhattisgarh", risk: "high", riskScore: 74, deploymentDays: 165, consecutiveDays: 19, sleepScore: 4.6, stressScore: 7.3, lastCheckin: "2026-08-21", dutyHours: 13.8 },
  { id: "P-0089", name: "Inspector Geeta Rawat", unit: "1st Bn CISF", rank: "Inspector", posting: "Mumbai Airport", risk: "low", riskScore: 18, deploymentDays: 30, consecutiveDays: 3, sleepScore: 7.8, stressScore: 2.1, lastCheckin: "2026-08-21", dutyHours: 8.5 },
  { id: "P-0407", name: "HC Vikram Thakur", unit: "5th Bn BSF", rank: "Head Constable", posting: "Rajasthan Border", risk: "medium", riskScore: 61, deploymentDays: 128, consecutiveDays: 14, sleepScore: 5.5, stressScore: 6.1, lastCheckin: "2026-08-20", dutyHours: 12.0 },
];

export const riskDistribution = [
  { label: "Critical", value: 8, color: "#c0392b" },
  { label: "High", value: 23, color: "#d4923a" },
  { label: "Medium", value: 47, color: "#2a7c6e" },
  { label: "Low", value: 122, color: "#7a8c5e" },
];

export const weeklyStressData = [
  { day: "Mon", avgStress: 5.2, avgSleep: 6.1, avgEnergy: 5.8 },
  { day: "Tue", avgStress: 5.8, avgSleep: 5.9, avgEnergy: 5.5 },
  { day: "Wed", avgStress: 6.4, avgSleep: 5.6, avgEnergy: 5.1 },
  { day: "Thu", avgStress: 6.1, avgSleep: 5.8, avgEnergy: 5.3 },
  { day: "Fri", avgStress: 7.2, avgSleep: 5.2, avgEnergy: 4.7 },
  { day: "Sat", avgStress: 6.8, avgSleep: 5.4, avgEnergy: 4.9 },
  { day: "Sun", avgStress: 5.5, avgSleep: 6.3, avgEnergy: 5.9 },
];

export const dutyHoursTrend = [
  { week: "W1", avg: 10.2, threshold: 12 },
  { week: "W2", avg: 11.5, threshold: 12 },
  { week: "W3", avg: 13.1, threshold: 12 },
  { week: "W4", avg: 14.8, threshold: 12 },
  { week: "W5", avg: 13.9, threshold: 12 },
  { week: "W6", avg: 15.2, threshold: 12 },
  { week: "W7", avg: 14.1, threshold: 12 },
  { week: "W8", avg: 12.8, threshold: 12 },
];

export const alerts = [
  { id: "ALT-001", personnelId: "P-0203", name: "Constable Amit Verma", type: "critical", message: "31 consecutive duty days without rest. Immediate rotation recommended.", time: "10 mins ago", unit: "9th Bn ITBP" },
  { id: "ALT-002", personnelId: "P-0091", name: "Constable Rajesh Kumar", type: "high", message: "Self-reported sleep score below 4.0 for 5 consecutive days.", time: "1 hr ago", unit: "4th Bn CRPF" },
  { id: "ALT-003", personnelId: "P-0312", name: "Constable Ramesh Singh", type: "high", message: "Workload index exceeded threshold for 3 weeks. Counseling advised.", time: "3 hrs ago", unit: "6th Bn CRPF" },
  { id: "ALT-004", personnelId: "P-0407", name: "HC Vikram Thakur", type: "medium", message: "Leave pattern anomaly detected — no leave in 128 days.", time: "Yesterday", unit: "5th Bn BSF" },
  { id: "ALT-005", personnelId: "P-0044", name: "HC Suresh Yadav", type: "medium", message: "Energy score trending downward over last 14 days.", time: "Yesterday", unit: "7th Bn BSF" },
];

export const recommendations = [
  { id: "R-001", personnelId: "P-0203", name: "Constable Amit Verma", priority: "immediate", action: "Mandatory rotation from Ladakh sector. Schedule medical examination and 14-day rest period.", officer: "Welfare Officer Lt. Col. Meera Bose" },
  { id: "R-002", personnelId: "P-0091", name: "Constable Rajesh Kumar", priority: "urgent", action: "Schedule welfare counseling session. Review duty roster for reduced hours over next 30 days.", officer: "Welfare Officer Sub. Insp. Anand Rao" },
  { id: "R-003", personnelId: "P-0312", name: "Constable Ramesh Singh", priority: "routine", action: "Peer support group referral. Workload redistribution to adjoining unit recommended.", officer: "Welfare Officer HC Pradeep Nair" },
];

export const operationalStats = {
  totalPersonnel: 200,
  criticalCount: 8,
  highRiskCount: 23,
  avgDeploymentDays: 127,
  avgDutyHours: 11.8,
  interventionsThisMonth: 14,
  checkinRate: 84,
  avgRestHours: 7.2,
};
