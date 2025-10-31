export const SECURITY_QUESTIONS = [
  "您母親的姓名是?",
  "您的出生城市是?",
  "您最喜歡的寵物名字是?",
  "您的小學校名是?",
  "您最喜歡的書籍是?",
] as const;

export type SecurityQuestion = typeof SECURITY_QUESTIONS[number];
