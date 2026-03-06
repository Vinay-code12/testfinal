// ── Agents ───────────────────────────────────────────────────────────────────
export const SEED_AGENTS = [
  {
    id: 'agent_7101kh8p1hqsepb9m4cypq2n7a4',
    name: 'New Agent Jesse',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Good Morning dear {{name}}. Jesse College wishes you good luck for your board exam. Thank you',
    prompt:
      'You are a friendly, helpful college assistant agent for Jesse College. Your job is to engage with students and parents to provide relevant information about the college. Always be warm, professional, and informative.',
    knowledge: [
      { id: 1, name: 'Jesse College FAQ', type: 'File', mode: 'Auto' },
      { id: 2, name: 'Admission Guide 2026', type: 'URL', mode: 'Manual' },
    ],
  },
  {
    id: 'agent_3701khb5pbadeextqx6gsq3q6tsk',
    name: 'Jessecollge followup1',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Hi, I am calling from Jesse College. Is this {{name}}?',
    prompt:
      'You are a follow-up agent for Jesse College. Contact students who inquired about admissions and guide them through the application process.',
    knowledge: [{ id: 3, name: 'Application Process', type: 'Text', mode: 'Auto' }],
  },
  {
    id: 'agent_9301khb8t699fsmvh3rp6aec5nkz',
    name: 'jesse college followup2',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Hello {{name}}, calling to follow up on your application to Jesse College.',
    prompt:
      'Second follow-up agent for prospective students. Focus on deadline reminders and document collection.',
    knowledge: [],
  },
  {
    id: 'agent_1401khb9wxe7em0b0srwd6etxp0t',
    name: 'jesse college final followup',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Hi {{name}}, this is your final reminder about Jesse College admission deadline.',
    prompt:
      'Final follow-up agent. Handle last-minute inquiries and push for commitment from prospective students.',
    knowledge: [],
  },
  {
    id: 'agent_4701khxme3tqfeqrvsj5bdnbaats',
    name: 'jesse pu college',
    language: 'en',
    phone: '917989288566',
    status: true,
    firstMessage:
      'Hi, I am Riya AI Counsellor from jesse PU & degree college. Is i am speaking to the parent of {{name}}',
    prompt:
      'You are Riya, an AI counsellor from Jesse PU & Degree College. You help parents understand the best courses for their children.',
    knowledge: [
      { id: 4, name: 'PU College Brochure', type: 'File', mode: 'Auto' },
      { id: 5, name: 'Fee Structure', type: 'File', mode: 'Manual' },
    ],
  },
]

// ── Lead Groups ───────────────────────────────────────────────────────────────
export const LEAD_GROUPS = [
  { id: 1, name: 'cbse5',          contacts: 261, preview: 'TARUN, ADITRI, SHREYA …'          },
  { id: 2, name: 'cbse4',          contacts: 198, preview: 'OSWIN, SAMUEL, DEEPAK …'           },
  { id: 3, name: 'cbse 3',         contacts: 447, preview: 'SHREYA, DHANUSH, ANANYA …'         },
  { id: 4, name: 'cbse2',          contacts: 449, preview: 'GIDEON, GUHAN, PRIYA …'            },
  { id: 5, name: 'CBSE -1',        contacts: 196, preview: 'MOHAMMED KHAISAR, ASIYA …'         },
  { id: 6, name: 'Pu College data 1', contacts: 21, preview: 'MOHAMMED KHAISAR, ASIYA …'       },
  { id: 7, name: 'ss',             contacts: 1,   preview: 'suhasini'                           },
]

// ── Result filter options ─────────────────────────────────────────────────────
export const RESULT_FILTERS = [
  { id: 'interested',    label: 'Interested',    emoji: '✅', color: 'success' },
  { id: 'notInterested', label: 'Not Interested', emoji: '❌', color: 'danger'  },
  { id: 'moderate',      label: 'Moderate',       emoji: '😐', color: 'warning' },
  { id: 'voicemail',     label: 'Voicemail',      emoji: '📱', color: 'accent'  },
  { id: 'noInput',       label: 'No User Input',  emoji: '🔕', color: 'accent'  },
]

// ── Lead Contacts (per group) ─────────────────────────────────────────────────
// Generates a realistic set of contacts for any group
const _NAMES = [
  'MOHAMMED KHAISAR','ASIYA','IQRA','NIKHIL','MOHAMMED','KUBRA','TARUN','ADITRI',
  'SHREYA','DHANUSH','ANANYA','PRIYA','RAHUL','KIRAN','SUNITA','ARVIND','MEENA',
  'DEEPAK','LAKSHMI','SAMEER','FAIZA','ARJUN','NANDINI','RAJESH','POOJA','ARUN',
  'KAVITHA','SURESH','DIVYA','RAVI','SHALINI','VIGNESH','LEELA','SANJAY','REKHA',
  'PRAKASH','UMA','VINOD','GEETA','SURESH','RAMESH','SHILPA','HARISH','SWATHI',
  'GANESH','REVATHI','SATISH','VIJAYA','MOHAN','CHITRA','KUMAR','ASHA','SENTHIL',
  'BHAVANA','MADHAN','USHA','BALA','NISHA','PAVAN','SNEHA',
]
const _PHONES = [
  '9739445576','9886070187','9141579559','8553734662','8951288936','9901685151',
  '9876543210','8765432109','7654321098','6543210987','9988776655','8877665544',
  '7766554433','6655443322','9123456789','8234567890','7345678901','6456789012',
  '9012345678','8901234567','7890123456','6789012345','9567890123','8456789012',
  '7345670123','9234561234','8123450123','7012340123','9901234098','8790123987',
  '7679012876','9568901765','8457890654','7346789543','6235678432','9124567321',
  '9000011111','9111122222','9222233333','9333344444','9444455555','9555566666',
  '9666677777','9777788888','9888899999','9999900000','8000011111','8111122222',
  '8222233333','8333344444','8444455555','8555566666','8666677777','8777788888',
  '8888899999','8999900000','7000011111','7111122222','7222233333','7333344444',
]
const _RESULTS = ['interested','notInterested','moderate','voicemail','noInput','','','']

function _pick(arr, i) { return arr[i % arr.length] }

export function generateGroupContacts(groupId, count = 60) {
  return Array.from({ length: count }, (_, i) => ({
    id:     `${groupId}_${i + 1}`,
    name:   _pick(_NAMES, groupId * 7 + i),
    phone:  _pick(_PHONES, groupId * 13 + i),
    agent:  '',
    result: i < 3 ? _pick(_RESULTS, i) : _pick(_RESULTS, groupId + i),
  }))
}

// ── Call History ──────────────────────────────────────────────────────────────
export const CALL_HISTORY = [
  { id: 'conv_001', agent: 'New Agent Jesse', status: 'completed', duration: '3:42', time: '2026-03-05 09:12' },
  { id: 'conv_002', agent: 'jesse pu college', status: 'completed', duration: '5:18', time: '2026-03-05 10:44' },
  { id: 'conv_003', agent: 'Jessecollge followup1', status: 'failed', duration: '0:22', time: '2026-03-05 11:20' },
  { id: 'conv_004', agent: 'jesse college followup2', status: 'completed', duration: '4:01', time: '2026-03-05 14:05' },
  { id: 'conv_005', agent: 'jesse college final followup', status: 'failed', duration: '1:05', time: '2026-03-05 15:30' },
]

// ── Integrations ──────────────────────────────────────────────────────────────
export const INTEGRATIONS = [
  { name: 'Salesforce', desc: 'CRM & customer success', emoji: '☁️' },
  { name: 'Cursor', desc: 'AI agents for repositories', emoji: '⬡' },
  { name: 'HubSpot', desc: 'Marketing & sales platform', emoji: '🔶' },
  { name: 'Twilio', desc: 'Voice, SMS & WhatsApp', emoji: '🔵' },
  { name: 'Zendesk', desc: 'Customer support system', emoji: '🟩' },
  { name: 'Parallel', desc: 'Web API for AI apps', emoji: '▲' },
  { name: 'Amazon Connect', desc: 'AWS contact center', emoji: '🟧' },
  { name: 'WhatsApp', desc: 'Business messaging', emoji: '💬' },
  { name: 'Mavriq Native', desc: 'Built-in integration', emoji: '⬛' },
]

// ── Agent Prompts (global view) ───────────────────────────────────────────────
export const AGENT_PROMPTS = [
  { id: 'p1', agent: 'Akash-1', prompt: 'NEw prompt' },
  { id: 'p2', agent: 'test five', prompt: 'This is new prompt' },
  { id: 'p3', agent: 'Team Test', prompt: 'Hi this is team test prompt' },
  {
    id: 'p4',
    agent: 'Astrologer',
    prompt:
      'You are a friendly, natural, and helpful Astrologer assistant. You help clients dealing with Pooja, Rituals, Home issues with advising them astrology product by gently collecting information...',
  },
]
