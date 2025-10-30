import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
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

  // Create user
  const result = await db.insert(users).values({
    email: params.email,
    password: hashedPassword,
    name: params.name || null,
    loginMethod: "email",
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

// TODO: add feature queries here as your schema grows.
