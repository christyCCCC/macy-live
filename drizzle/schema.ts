import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }).unique(),
  phone: varchar("phone", { length: 20 }).unique(), // Phone number for SMS-based auth
  password: varchar("password", { length: 255 }), // Hashed password for email/password auth (optional for phone auth)
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  
  // Onboarding fields
  onboardingCompleted: int("onboardingCompleted").default(0).notNull(), // 0 = not completed, 1 = completed
  userType: mysqlEnum("userType", ["creator", "collector", "viewer"]),
  interests: text("interests"), // JSON array of selected art categories
  bio: text("bio"),
  avatar: text("avatar"), // URL to avatar image
  
  // Password reset fields
  passwordResetToken: varchar("passwordResetToken", { length: 255 }),
  passwordResetExpires: timestamp("passwordResetExpires"),
  
  // Security question for password reset
  securityQuestion: varchar("securityQuestion", { length: 255 }),
  securityAnswer: varchar("securityAnswer", { length: 255 }), // Hashed answer
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// TODO: Add your tables here