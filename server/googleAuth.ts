import { Router } from "express";
import { google } from "googleapis";
import { createUserWithGoogle, getUserByEmail } from "./db";
import { COOKIE_NAME, ONE_YEAR_MS } from "../shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { sdk } from "./_core/sdk";

const router = Router();

// Google OAuth2 client configuration
const getGoogleOAuthClient = () => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const callbackURL = process.env.GOOGLE_CALLBACK_URL || "http://localhost:3000/api/auth/google/callback";

  if (!clientId || !clientSecret) {
    throw new Error("Google OAuth credentials not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in environment variables.");
  }

  return new google.auth.OAuth2(clientId, clientSecret, callbackURL);
};

// Generate Google OAuth URL
router.get("/google", (req, res) => {
  try {
    const oauth2Client = getGoogleOAuthClient();
    
    const scopes = [
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/userinfo.profile",
    ];

    const authUrl = oauth2Client.generateAuthUrl({
      access_type: "offline",
      scope: scopes,
      prompt: "consent",
    });

    res.redirect(authUrl);
  } catch (error: any) {
    console.error("[Google OAuth] Error generating auth URL:", error.message);
    res.redirect(`/login?error=${encodeURIComponent("Google OAuth not configured. Please check server logs.")}`);
  }
});

// Handle Google OAuth callback
router.get("/google/callback", async (req, res) => {
  const { code, error } = req.query;

  if (error) {
    console.error("[Google OAuth] Authorization error:", error);
    return res.redirect(`/login?error=${encodeURIComponent("Google authorization failed")}`);
  }

  if (!code || typeof code !== "string") {
    return res.redirect(`/login?error=${encodeURIComponent("Invalid authorization code")}`);
  }

  try {
    const oauth2Client = getGoogleOAuthClient();
    
    // Exchange code for tokens
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    // Get user info from Google
    const oauth2 = google.oauth2({ version: "v2", auth: oauth2Client });
    const { data } = await oauth2.userinfo.get();

    if (!data.email) {
      throw new Error("Email not provided by Google");
    }

    // Check if user exists
    let user = await getUserByEmail(data.email);

    if (!user) {
      // Create new user
      user = await createUserWithGoogle({
        email: data.email,
        name: data.name || undefined,
        avatar: data.picture || undefined,
        openId: data.id || undefined,
      });
      console.log("[Google OAuth] New user created:", data.email);
    } else {
      console.log("[Google OAuth] Existing user logged in:", data.email);
    }

    // Create session token for the user
    // For Google OAuth users, we use email as identifier if openId is not available
    const identifier = user.openId || user.email;
    if (!identifier) {
      throw new Error("User identifier not available");
    }

    const sessionToken = await sdk.createSessionToken(identifier, {
      name: user.name || "",
      expiresInMs: ONE_YEAR_MS,
    });

    const cookieOptions = getSessionCookieOptions(req);
    res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

    // Redirect to onboarding if first time, otherwise to home
    if (!user.onboardingCompleted) {
      res.redirect("/onboarding");
    } else {
      res.redirect("/artist-zone");
    }
  } catch (error: any) {
    console.error("[Google OAuth] Callback error:", error.message);
    res.redirect(`/login?error=${encodeURIComponent("Failed to authenticate with Google")}`);
  }
});

export function registerGoogleAuthRoutes(app: any) {
  app.use("/api/auth", router);
  console.log("[Google OAuth] Routes registered at /api/auth/google");
}
