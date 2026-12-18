import { creditsUsed, TABLES, type getProfile } from '@/lib/db';

type Ctx = Awaited<ReturnType<typeof getProfile>>;
export async function checkCredit(ctx: Pick<Ctx, 'sb' | 'user' | 'limits'>) {
  const used = await creditsUsed(ctx.sb, ctx.user.id);
  return { used, limit: ctx.limits.aiCredits, ok: used < ctx.limits.aiCredits };
}
export async function spendCredit(ctx: Pick<Ctx, 'sb' | 'user'>, kind: 'extract' | 'assistant', detail?: string) {
  await ctx.sb.from(TABLES.usage).insert({ user_id: ctx.user.id, kind, detail: detail ?? null });
}
