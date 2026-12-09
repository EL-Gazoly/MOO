import { ConvexError, v } from "convex/values";
import { mutation } from "./_generated/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submit = mutation({
  args: { email: v.string(), message: v.string() },
  handler: async (ctx, { email, message }) => {
    const e = email.trim().slice(0, 254);
    const m = message.trim();
    if (!EMAIL.test(e)) throw new ConvexError("That email doesn't look right.");
    if (m.length < 3 || m.length > 2000) throw new ConvexError("Message should be 3–2000 characters.");
    await ctx.db.insert("messages", { email: e, message: m });
  },
});
