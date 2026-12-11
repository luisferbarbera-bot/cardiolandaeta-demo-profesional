// Smoke conversacional · Plan Profesional: reserva por menú de reglas + recordatorio de ejemplo + derivación.
export default async ({ window: w, $$, wait, log }) => {
  const say = async (v) => { w.CL.wa.say(v); await wait(750); };
  const lastChips = () => [...$$(".wa-msg--in").pop().querySelectorAll(".wa-chip")].map((b) => b.dataset.v);
  const all = () => $$(".wa-msg--in .wa-bubble").map((b) => b.textContent).join(" | ");
  const fail = (m) => { throw new Error(m + "\n" + all()); };
  if (w.CL.assistant) fail("el motor de IA no debe existir en Profesional");
  await say("Hola"); if (!/7 Hablar con la secretaria/.test(all())) fail("sin menú");
  await say("6"); await say("aqui"); await say("1"); await say("cardio");
  const days = lastChips(); await say(days[days.length - 1]);
  await say(lastChips()[0]); await say("Paciente Menú Demo"); await say("04165557788");
  const a = w.CL.store.get().appts.find((x) => x.channel === "whatsapp" && x.history[0].by === "WhatsApp automatizado");
  if (!a || a.status !== "confirmada") fail("la cita no está en el store");
  if (!a.reminders.length) fail("sin recordatorios programados");
  log("  ✓ reserva por menú:", a.code, "· recordatorios:", a.reminders.map((r) => r.label).join(", "));
  await say("__reminder"); if (!/Recordatorio:/.test(all())) fail("sin recordatorio de ejemplo");
  await say("1"); if (!/Confirmaste tu asistencia/i.test(all())) fail("no procesó respuesta al recordatorio");
  await say("7"); if (!w.CL.store.get().notifs.some((n) => /pidió hablar/.test(n.text))) fail("sin derivación");
  const chat = w.CL.store.get().chats.find((c) => c.engine === "reglas");
  if (!chat || chat.outcome !== "cita" || !chat.handoff) fail("conversación no registrada");
  log("  ✓ recordatorio de ejemplo, confirmación de asistencia, derivación y registro");
};
