import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { updateUserOnboarding, registerUser, loginUser, requestPasswordReset, verifyResetToken, resetPassword, verifySecurityAnswer, registerWithPhone, loginWithPhone } from "./db";
import { sendVerificationCode, verifyCode } from "./smsService";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    register: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          password: z.string().min(6),
          name: z.string().optional(),
          securityQuestion: z.string().optional(),
          securityAnswer: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          const user = await registerUser(input);
          // TODO: Create session for the user
          return { success: true, user };
        } catch (error: any) {
          throw new Error(error.message || "Registration failed");
        }
      }),
    login: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          password: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          const user = await loginUser(input);
          // TODO: Create session for the user
          return { success: true, user };
        } catch (error: any) {
          throw new Error(error.message || "Login failed");
        }
      }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    requestPasswordReset: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        return await requestPasswordReset(input.email);
      }),
    verifyResetToken: publicProcedure
      .input(z.object({ token: z.string() }))
      .query(async ({ input }) => {
        return await verifyResetToken(input.token);
      }),
    resetPassword: publicProcedure
      .input(
        z.object({
          token: z.string(),
          newPassword: z.string().min(6),
          securityAnswer: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return await resetPassword(input);
      }),
    verifySecurityAnswer: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          securityAnswer: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        return await verifySecurityAnswer(input);
      }),
  }),

  onboarding: router({
    updateProfile: protectedProcedure
      .input(
        z.object({
          userType: z.enum(["creator", "collector", "viewer"]).optional(),
          interests: z.array(z.string()).optional(),
          bio: z.string().optional(),
          avatar: z.string().optional(),
          onboardingCompleted: z.boolean().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const updatedUser = await updateUserOnboarding({
          userId: ctx.user.id,
          ...input,
        });
        return { success: true, user: updatedUser };
      }),
  }),

  sms: router({
    sendCode: publicProcedure
      .input(z.object({ phone: z.string().min(10).max(20) }))
      .mutation(async ({ input }) => {
        const result = await sendVerificationCode(input.phone);
        return result;
      }),
    
    verifyCode: publicProcedure
      .input(z.object({ 
        phone: z.string().min(10).max(20),
        code: z.string().length(6),
      }))
      .mutation(async ({ input }) => {
        const result = await verifyCode(input.phone, input.code);
        return result;
      }),
    
    registerWithPhone: publicProcedure
      .input(z.object({
        phone: z.string().min(10).max(20),
        code: z.string().length(6),
        name: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // Verify code first
        const verification = await verifyCode(input.phone, input.code);
        if (!verification.success) {
          throw new Error(verification.message);
        }

        // Register user
        try {
          const user = await registerWithPhone({
            phone: input.phone,
            name: input.name,
          });
          return { success: true, user };
        } catch (error: any) {
          throw new Error(error.message || "Registration failed");
        }
      }),
    
    loginWithPhone: publicProcedure
      .input(z.object({
        phone: z.string().min(10).max(20),
        code: z.string().length(6),
      }))
      .mutation(async ({ input }) => {
        // Verify code first
        const verification = await verifyCode(input.phone, input.code);
        if (!verification.success) {
          throw new Error(verification.message);
        }

        // Login user
        try {
          const user = await loginWithPhone(input.phone);
          return { success: true, user };
        } catch (error: any) {
          throw new Error(error.message || "Login failed");
        }
      }),
  }),

  // TODO: add feature routers here
});

export type AppRouter = typeof appRouter;
