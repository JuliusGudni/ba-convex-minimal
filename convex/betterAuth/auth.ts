import { getStaticAuth } from "@convex-dev/better-auth";
import { createAuth } from "../auth";
import { v } from "convex/values";
import { mutation } from "./_generated/server";

// Export a static instance for Better Auth schema generation
export const auth = getStaticAuth(createAuth);

export const setUserRole = mutation({
    args: {
      authId: v.id("user"),
      userRole: v.string(),
    },
    handler: async (ctx, args) => {
      await ctx.db.patch(args.authId, {
        userRole: args.userRole,
      });
    },
  });