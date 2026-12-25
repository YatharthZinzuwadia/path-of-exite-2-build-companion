/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  // CLAUDE.md holds the instructions here, so `next dev` shouldn't add an AGENTS.md.
  agentRules: false,
};
