import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserOnboarding(params: {
  userId: number;
  userType?: "creator" | "collector" | "viewer";
  interests?: string[];
  bio?: string;
  avatar?: string;
  onboardingCompleted?: boolean;
}) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update user onboarding: database not available");
    return undefined;
  }

  const updateData: Record<string, unknown> = {};

  if (params.userType !== undefined) {
    updateData.userType = params.userType;
  }
  if (params.interests !== undefined) {
    updateData.interests = JSON.stringify(params.interests);
  }
  if (params.bio !== undefined) {
    updateData.bio = params.bio;
  }
  if (params.avatar !== undefined) {
    updateData.avatar = params.avatar;
  }
  if (params.onboardingCompleted !== undefined) {
    updateData.onboardingCompleted = params.onboardingCompleted ? 1 : 0;
  }

  try {
    await db.update(users).set(updateData).where(eq(users.id, params.userId));
    
    // Return updated user
    const result = await db.select().from(users).where(eq(users.id, params.userId)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to update user onboarding:", error);
    throw error;
  }
}

export async function registerUser(params: {
  email: string;
  password: string;
  name?: string;
  securityQuestion?: string;
  securityAnswer?: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Check if email already exists
  const existing = await db.select().from(users).where(eq(users.email, params.email)).limit(1);
  if (existing.length > 0) {
    throw new Error("Email already registered");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(params.password, 10);
  
  // Hash security answer if provided
  let hashedSecurityAnswer = null;
  if (params.securityAnswer) {
    hashedSecurityAnswer = await bcrypt.hash(params.securityAnswer.toLowerCase().trim(), 10);
  }

  // Create user
  const result = await db.insert(users).values({
    email: params.email,
    password: hashedPassword,
    name: params.name || null,
    loginMethod: "email",
    securityQuestion: params.securityQuestion || null,
    securityAnswer: hashedSecurityAnswer,
  });

  // Return created user (without password)
  const userId = Number(result[0].insertId);
  const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  
  if (user.length === 0) {
    throw new Error("Failed to create user");
  }

  const { password: _, ...userWithoutPassword } = user[0];
  return userWithoutPassword;
}

export async function loginUser(params: {
  email: string;
  password: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Find user by email
  const result = await db.select().from(users).where(eq(users.email, params.email)).limit(1);
  
  if (result.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result[0];

  // Verify password
  if (!user.password) {
    throw new Error("Invalid email or password");
  }

  const isValidPassword = await bcrypt.compare(params.password, user.password);
  if (!isValidPassword) {
    throw new Error("Invalid email or password");
  }

  // Update last signed in
  await db.update(users).set({ lastSignedIn: new Date() }).where(eq(users.id, user.id));

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export async function requestPasswordReset(email: string) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Find user by email
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  
  if (result.length === 0) {
    // Don't reveal if email exists or not for security
    return { success: true, message: "If the email exists, a reset link will be sent" };
  }

  const user = result[0];

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetExpires = new Date(Date.now() + 3600000); // 1 hour from now

  // Save token to database
  await db.update(users)
    .set({
      passwordResetToken: resetToken,
      passwordResetExpires: resetExpires,
    })
    .where(eq(users.id, user.id));

  // In production, send email here
  // For development, log the reset link
  const resetUrl = `${process.env.VITE_APP_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
  console.log("\n=== PASSWORD RESET REQUEST ===");
  console.log(`Email: ${email}`);
  console.log(`Reset URL: ${resetUrl}`);
  console.log(`Token expires: ${resetExpires.toISOString()}`);
  console.log("==============================\n");

  return { success: true, message: "If the email exists, a reset link will be sent", resetUrl };
}

export async function verifyResetToken(token: string) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.select()
    .from(users)
    .where(eq(users.passwordResetToken, token))
    .limit(1);

  if (result.length === 0) {
    throw new Error("Invalid or expired reset token");
  }

  const user = result[0];

  // Check if token has expired
  if (!user.passwordResetExpires || new Date() > new Date(user.passwordResetExpires)) {
    throw new Error("Reset token has expired");
  }

  return { 
    valid: true, 
    email: user.email,
    hasSecurityQuestion: !!user.securityQuestion,
    securityQuestion: user.securityQuestion || null,
  };
}

export async function verifySecurityAnswer(params: {
  email: string;
  securityAnswer: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Find user by email
  const result = await db.select().from(users).where(eq(users.email, params.email)).limit(1);
  
  if (result.length === 0) {
    throw new Error("User not found");
  }

  const user = result[0];

  // Check if user has security question set
  if (!user.securityAnswer) {
    throw new Error("No security question set for this account");
  }

  // Verify answer (case-insensitive, trimmed)
  const isValidAnswer = await bcrypt.compare(
    params.securityAnswer.toLowerCase().trim(),
    user.securityAnswer
  );

  if (!isValidAnswer) {
    throw new Error("Incorrect security answer");
  }

  return { valid: true, securityQuestion: user.securityQuestion };
}

export async function resetPassword(params: {
  token: string;
  newPassword: string;
  securityAnswer?: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Verify token first
  const result = await db.select()
    .from(users)
    .where(eq(users.passwordResetToken, params.token))
    .limit(1);

  if (result.length === 0) {
    throw new Error("Invalid or expired reset token");
  }

  const user = result[0];

  // Check if token has expired
  if (!user.passwordResetExpires || new Date() > new Date(user.passwordResetExpires)) {
    throw new Error("Reset token has expired");
  }

  // Verify security answer if user has one set
  if (user.securityAnswer) {
    if (!params.securityAnswer) {
      throw new Error("Security answer is required");
    }
    
    const isValidAnswer = await bcrypt.compare(
      params.securityAnswer.toLowerCase().trim(),
      user.securityAnswer
    );
    
    if (!isValidAnswer) {
      throw new Error("Incorrect security answer");
    }
  }

  // Hash new password
  const hashedPassword = await bcrypt.hash(params.newPassword, 10);

  // Update password and clear reset token
  await db.update(users)
    .set({
      password: hashedPassword,
      passwordResetToken: null,
      passwordResetExpires: null,
    })
    .where(eq(users.id, user.id));

  return { success: true, message: "Password has been reset successfully" };
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createUserWithGoogle(data: {
  email: string;
  name?: string;
  avatar?: string;
  openId?: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Create user
  const result = await db.insert(users).values({
    email: data.email,
    name: data.name || null,
    avatar: data.avatar || null,
    openId: data.openId || null,
    password: null, // Google OAuth users don't have password
    loginMethod: "google",
  });

  // Return created user
  const userId = Number(result[0].insertId);
  const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  
  if (user.length === 0) {
    throw new Error("Failed to create user");
  }

  return user[0];
}

export async function registerWithPhone(params: {
  phone: string;
  name?: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Check if phone already exists
  const existing = await db.select().from(users).where(eq(users.phone, params.phone)).limit(1);
  if (existing.length > 0) {
    throw new Error("Phone number already registered");
  }

  // Create user
  const result = await db.insert(users).values({
    phone: params.phone,
    name: params.name || null,
    loginMethod: "phone",
    password: null, // Phone-based auth doesn't use password
  });

  // Return created user
  const userId = Number(result[0].insertId);
  const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  
  if (user.length === 0) {
    throw new Error("Failed to create user");
  }

  return user[0];
}

export async function loginWithPhone(phone: string) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Find user by phone
  const result = await db.select().from(users).where(eq(users.phone, phone)).limit(1);
  
  if (result.length === 0) {
    throw new Error("Phone number not registered");
  }

  const user = result[0];

  // Update last signed in
  await db.update(users).set({ lastSignedIn: new Date() }).where(eq(users.id, user.id));

  return user;
}

export async function getUserByPhone(phone: string) {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.phone, phone)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.
