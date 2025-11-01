import crypto from "crypto";

// In-memory storage for verification codes (use Redis in production)
const verificationCodes = new Map<string, { code: string; expiresAt: number; attempts: number }>();
const rateLimits = new Map<string, number>();

const CODE_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_MS = 60 * 1000; // 60 seconds cooldown
const MAX_ATTEMPTS = 3;

/**
 * Generate a 6-digit verification code
 */
function generateCode(): string {
  return crypto.randomInt(100000, 999999).toString();
}

/**
 * Send SMS verification code
 * @param phone Phone number
 * @returns Success status and message
 */
export async function sendVerificationCode(phone: string): Promise<{ success: boolean; message: string; code?: string }> {
  // Check rate limit
  const lastSent = rateLimits.get(phone);
  if (lastSent && Date.now() - lastSent < RATE_LIMIT_MS) {
    const remainingSeconds = Math.ceil((RATE_LIMIT_MS - (Date.now() - lastSent)) / 1000);
    return {
      success: false,
      message: `請等待 ${remainingSeconds} 秒後再重新發送`,
    };
  }

  // Generate code
  const code = generateCode();
  const expiresAt = Date.now() + CODE_EXPIRY_MS;

  // Store code
  verificationCodes.set(phone, { code, expiresAt, attempts: 0 });
  rateLimits.set(phone, Date.now());

  // In production, integrate with SMS service (Twilio, Alibaba Cloud SMS, etc.)
  // For development, log to console
  console.log("\n=== SMS VERIFICATION CODE ===");
  console.log(`Phone: ${phone}`);
  console.log(`Code: ${code}`);
  console.log(`Expires: ${new Date(expiresAt).toISOString()}`);
  console.log("============================\n");

  return {
    success: true,
    message: "驗證碼已發送",
    code: process.env.NODE_ENV === "development" ? code : undefined, // Only return code in dev mode
  };
}

/**
 * Verify SMS code
 * @param phone Phone number
 * @param code Verification code
 * @returns Verification result
 */
export async function verifyCode(phone: string, code: string): Promise<{ success: boolean; message: string }> {
  const stored = verificationCodes.get(phone);

  if (!stored) {
    return {
      success: false,
      message: "驗證碼不存在或已過期",
    };
  }

  // Check expiry
  if (Date.now() > stored.expiresAt) {
    verificationCodes.delete(phone);
    return {
      success: false,
      message: "驗證碼已過期,請重新發送",
    };
  }

  // Check attempts
  if (stored.attempts >= MAX_ATTEMPTS) {
    verificationCodes.delete(phone);
    return {
      success: false,
      message: "驗證次數過多,請重新發送驗證碼",
    };
  }

  // Verify code
  if (stored.code !== code) {
    stored.attempts++;
    return {
      success: false,
      message: `驗證碼錯誤,剩餘 ${MAX_ATTEMPTS - stored.attempts} 次機會`,
    };
  }

  // Success - remove code
  verificationCodes.delete(phone);
  rateLimits.delete(phone);

  return {
    success: true,
    message: "驗證成功",
  };
}

/**
 * Clean up expired codes (call periodically)
 */
export function cleanupExpiredCodes() {
  const now = Date.now();
  for (const [phone, data] of verificationCodes.entries()) {
    if (now > data.expiresAt) {
      verificationCodes.delete(phone);
    }
  }
}

// Cleanup every 5 minutes
setInterval(cleanupExpiredCodes, 5 * 60 * 1000);
