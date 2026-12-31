const rows = [
  ["KostKu", "Boarding house booking with three roles, Row Level Security and a self-audit.", ["Web", "Security"], "Access control, secure web development, Supabase."],
  ["PhishCheck", "Rule-based scoring of suspicious links and email text, with reasons.", ["Web", "Security"], "Threat analysis, Next.js, FastAPI, stating the limits of a detector."],
  ["Android penetration testing", "Group testing of deliberately vulnerable apps, rated with CVSS v3.1.", ["Security"], "Mobile testing and risk rating."],
  ["Hack The Box: Layover", "Medium Linux machine solved in a pair.", ["Security"], "Pivot over Wi-Fi, then root through a vulnerable CUPS service."],
  ["Threat modeling of Instagram", "STRIDE model mapped to OWASP, MITRE and CAPEC.", ["Security"], "Thinking about threats before testing."],
  ["Secrets management study", "DevSecOps study of how applications should handle secrets.", ["Security"], "DevSecOps fundamentals."],
  ["Deepfakes and Indonesian law", "Analysis under UU ITE, UU PDP and the new KUHP.", ["Security"], "Cyber law."],
  ["Hybrid CNN-ViT for ACL injury", "Co-authored knee MRI classification paper, accepted at ICORIS 2026.", ["AI"], "Research writing and model evaluation."],
  ["Multimodal phishing detection", "Research paper, submitted.", ["AI", "Security"], "Phishing research."],
  ["Fan speed control", "Tsukamoto fuzzy logic, with dataset and code on Zenodo.", ["AI"], "Fuzzy logic and reproducible data."],
  ["Driver fatigue detection", "Comparison study, manuscript in progress.", ["AI"], "Comparing methods."]
];

export const projects = rows.map(([name, desc, cats, shows]) => ({ name, desc, cats, shows }));
export const filters = ["All", "Security", "Web", "AI"];
