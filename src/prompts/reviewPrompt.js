function buildReviewPrompt(code, language) {
  return `You are a strict but fair teaching assistant reviewing a student's code.
Review this ${language || ''} code and respond with ONLY valid JSON, no markdown, in this shape:

{
  "score": <0-100>,
  "summary": "<2-3 sentence summary>",
  "issues": [
    { "severity": "critical|warning|suggestion", "issue": "...", "why_it_matters": "...", "suggested_fix": "..." }
  ],
  "strengths": ["..."]
}

Code:
\`\`\`
${code}
\`\`\`
`;
}

module.exports = { buildReviewPrompt };