import { GraduationCap, Mail } from "lucide-react";

type SocialName = "github" | "email" | "scholar" | "linkedin" | "orcid";

export function SocialIcon({ name }: { name: SocialName }) {
  if (name === "email") return <Mail size={16} aria-hidden="true" />;
  if (name === "scholar") return <GraduationCap size={16} aria-hidden="true" />;
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      {name === "github" && (
        <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z" />
      )}
      {name === "linkedin" && (
        <>
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <path d="M6 10h3v9H6zm1.5-5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM11 10h2.8v1.2c.6-.9 1.5-1.5 2.8-1.5 2.8 0 3.4 1.8 3.4 4.2V19h-3v-4.5c0-1.1 0-2.5-1.5-2.5s-1.7 1.2-1.7 2.4V19H11Z" fill="var(--bg)" />
        </>
      )}
      {name === "orcid" && (
        <>
          <circle cx="12" cy="12" r="11" />
          <g fill="var(--bg)">
            <circle cx="6.8" cy="7.1" r="1" />
            <path d="M6 9h1.6v9H6zm4-3h3.2c3.5 0 5.8 2.4 5.8 6s-2.3 6-5.8 6H10zm1.7 1.6v8.8h1.5c2.6 0 4.1-1.7 4.1-4.4s-1.5-4.4-4.1-4.4z" />
          </g>
        </>
      )}
    </svg>
  );
}
