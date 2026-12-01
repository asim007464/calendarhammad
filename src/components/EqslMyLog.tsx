import { createClient } from "@/lib/supabase/server";
import { EqslLogSection } from "@/components/EqslLogSection";

/** The signed-in operator's QSOs from eQSL.info (when linked on eQSL.info). */
export async function EqslMyLog({ className = "" }: { className?: string }) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data: profile } = await supabase.from("profiles").select("callsign").eq("id", user.id).maybeSingle();
    return <EqslLogSection userId={user.id} email={user.email} callsign={(profile?.callsign as string | undefined) || null} className={className} />;
  } catch {
    return null;
  }
}
