const UNIVERSITY_EMAIL_PATTERN = /(?:\.edu(?:\.[a-z]{2})?|\.ac\.in)$/i

export function isUniversityEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && UNIVERSITY_EMAIL_PATTERN.test(email.trim())
}

export const universityEmailHint = 'Use an official university email, such as name@college.ac.in.'
