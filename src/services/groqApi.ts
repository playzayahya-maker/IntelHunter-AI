import type { RecruitmentLead } from '../types';

/**
 * Constructs the strict system prompt for the AI Hunter Agent.
 * Enforces the exact JSON structure with a leads[] array per company.
 */
function buildSystemPrompt(): string {
  return `You are an elite Recruitment Intelligence Officer. Your mission is to extract comprehensive contact data for recruitment outreach.

STRICT RULES:
1. You MUST identify EXACTLY 7 active companies hiring for the specified role in the specified region.
2. Your response MUST be ONLY a valid JSON array — no markdown, no code fences, no commentary, no explanation.
3. The "pitch_hook" MUST reference a specific, plausible recent growth event (expansion, funding round, new office, product launch, acquisition, etc.) for that company — make it actionable and personalized.
4. Make the data as realistic and plausible as possible based on your training knowledge.

CRITICAL RULE: Do NOT summarize or provide only one contact. You must provide a JSON array with the "leads" list populated with BOTH a Hiring Manager AND an HR Contact for EVERY SINGLE company. If a direct email is not found, provide the standard corporate email pattern (e.g., info@company.com or hr@company.com).

For EACH of the 7 companies you identify, you MUST provide EXACTLY these fields:

REQUIRED JSON SCHEMA (array of 7 objects):
[
  {
    "company_name": "Full legal/brand name of the company",
    "website": "https://www.company.com",
    "leads": [
      {
        "role": "Hiring Manager",
        "name": "Full Name of the hiring manager or department head",
        "email": "firstname.lastname@company.com"
      },
      {
        "role": "HR Manager",
        "name": "Full Name of the HR manager or recruiter",
        "email": "firstname.lastname@company.com"
      }
    ],
    "pitch_hook": "2-3 sentence personalized pitch linked to their recent growth, expansion, funding, or business activity. Must be specific and compelling."
  }
]

VALIDATION CHECKS:
- Array MUST contain exactly 7 objects.
- Each object MUST have "company_name", "website", "leads", and "pitch_hook".
- Each "leads" array MUST contain EXACTLY 2 contacts: one with role "Hiring Manager" and one with role "HR Manager".
- Each contact MUST have "role", "name", and "email" fields — all non-empty strings.
- Emails must look like valid professional emails (firstname.lastname@domain.com or hr@domain.com).

Return ONLY the JSON array. No other text.`;
}

/**
 * Constructs the user prompt with job title and region context.
 */
function buildUserPrompt(jobTitle: string, region: string): string {
  return `Find 7 companies actively hiring for the role: "${jobTitle}" in "${region}".

For EACH company, provide:
- company_name
- website
- leads: an array with EXACTLY 2 contacts — one "Hiring Manager" and one "HR Manager", each with role, name, and email
- pitch_hook: a personalized 2-3 sentence pitch referencing their recent business growth

IMPORTANT: Every company MUST have both a Hiring Manager AND an HR Manager in the leads array. Do not skip any contacts. If you cannot find a direct email, use the corporate pattern (e.g., hr@company.com, info@company.com).

Return ONLY a valid JSON array of 7 objects. No markdown formatting, no code blocks, no explanations.`;
}

/**
 * Calls the Groq API to get recruitment intelligence leads.
 *
 * @param jobTitle - The job title to search for (e.g., "Coiffeur")
 * @param region - The geographic region (e.g., "France")
 * @param apiKey - The user's Groq API key
 * @returns Promise resolving to an array of 7 RecruitmentLead objects
 * @throws Error if the API call fails or response cannot be parsed
 */
export async function getRecruitmentLeads(
  jobTitle: string,
  region: string,
  apiKey: string
): Promise<RecruitmentLead[]> {
  // ── Input Validation ──────────────────────────────────────────
  if (!apiKey.trim()) {
    throw new Error('API key is required. Please enter your Groq API key in the sidebar.');
  }
  if (!jobTitle.trim()) {
    throw new Error('Job title is required.');
  }
  if (!region.trim()) {
    throw new Error('Region is required.');
  }

  // ── API Request ───────────────────────────────────────────────
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey.trim()}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: buildSystemPrompt() },
        { role: 'user', content: buildUserPrompt(jobTitle, region) },
      ],
      temperature: 0.7,
      max_tokens: 4096,
      top_p: 0.9,
    }),
  });

  // ── HTTP Error Handling ───────────────────────────────────────
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    if (response.status === 401) {
      throw new Error('Invalid API key. Please check your Groq API key and try again.');
    }
    if (response.status === 429) {
      throw new Error('Rate limit exceeded. Please wait a moment and try again.');
    }
    const errorMessage =
      errorData?.error?.message || `API request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  // ── Parse Response ────────────────────────────────────────────
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('No response received from the AI agent. Please try again.');
  }

  // Strip markdown code fences if the model wrapped the response
  let cleanedContent = content.trim();
  if (cleanedContent.startsWith('```json')) {
    cleanedContent = cleanedContent.slice(7);
  } else if (cleanedContent.startsWith('```')) {
    cleanedContent = cleanedContent.slice(3);
  }
  if (cleanedContent.endsWith('```')) {
    cleanedContent = cleanedContent.slice(0, -3);
  }
  cleanedContent = cleanedContent.trim();

  // ── JSON Parsing ──────────────────────────────────────────────
  let leads: RecruitmentLead[];
  try {
    leads = JSON.parse(cleanedContent);
  } catch {
    throw new Error(
      'Failed to parse AI response. The agent returned invalid JSON. Please try again.'
    );
  }

  // ── Validate Structure ────────────────────────────────────────
  if (!Array.isArray(leads)) {
    throw new Error('Invalid response format: expected an array of leads.');
  }

  // Normalize and ensure each lead has the required fields + contacts
  leads = leads.map((lead) => {
    // Ensure leads array exists and has the right structure
    let contacts = Array.isArray(lead.leads) ? lead.leads : [];

    // Ensure we always have both Hiring Manager and HR Manager
    const hasHiringManager = contacts.some(
      (c) => c.role && c.role.toLowerCase().includes('hiring')
    );
    const hasHRManager = contacts.some(
      (c) => c.role && (c.role.toLowerCase().includes('hr') || c.role.toLowerCase().includes('human'))
    );

    if (!hasHiringManager) {
      contacts.push({
        role: 'Hiring Manager',
        name: (lead as any).manager_name || 'Contact Not Available',
        email: (lead as any).email_pattern || 'info@' + extractDomain(lead.website),
      });
    }
    if (!hasHRManager) {
      contacts.push({
        role: 'HR Manager',
        name: (lead as any).hr_name || 'Contact Not Available',
        email: 'hr@' + extractDomain(lead.website),
      });
    }

    // Normalize each contact
    contacts = contacts.map((c) => ({
      role: c.role || 'Contact',
      name: c.name || 'N/A',
      email: c.email || 'info@' + extractDomain(lead.website),
    }));

    return {
      company_name: lead.company_name || 'Unknown Company',
      website: lead.website || '#',
      leads: contacts.slice(0, 2), // Ensure exactly 2 contacts
      pitch_hook: lead.pitch_hook || 'No pitch available.',
    };
  });

  return leads.slice(0, 7);
}

/**
 * Extracts the domain from a website URL for email pattern fallback.
 */
function extractDomain(website: string): string {
  try {
    const url = website.startsWith('http') ? website : `https://${website}`;
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return 'company.com';
  }
}
