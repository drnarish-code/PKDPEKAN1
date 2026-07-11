// Supabase Edge Function: notify-on-aduan
// Deploy with: supabase functions deploy notify-on-aduan
// Then create a Database Webhook (Dashboard > Database > Webhooks) that
// fires this function on INSERT into aduan_kerosakan.
//
// Uses Resend (resend.com) which has a free tier (100 emails/day) —
// set RESEND_API_KEY as a function secret:
//   supabase secrets set RESEND_API_KEY=your-key

import { serve } from "https://deno.land/std@0.203.0/http/server.ts"

serve(async (req) => {
  const payload = await req.json()
  const record = payload.record // the newly inserted aduan_kerosakan row

  const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY")
  const TECHNICIAN_EMAIL = "technician@pkdpekan.gov.my" // TODO: look up by facility/category
  const HOD_EMAIL = "hod@pkdpekan.gov.my"

  const body = {
    from: "PKD Pekan App <no-reply@pkdpekan.gov.my>",
    to: [TECHNICIAN_EMAIL, HOD_EMAIL],
    subject: `Aduan Kerosakan Baharu — ${record.kategori} (${record.facility})`,
    html: `
      <h3>Aduan Kerosakan Baharu</h3>
      <p><b>Kategori:</b> ${record.kategori}</p>
      <p><b>Facility:</b> ${record.facility}</p>
      <p><b>Lokasi:</b> ${record.lokasi}</p>
      <p><b>Maklumat:</b> ${record.maklumat}</p>
      ${record.gambar_url ? `<img src="${record.gambar_url}" width="300" />` : ""}
    `,
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })

  return new Response(JSON.stringify({ ok: res.ok }), {
    headers: { "Content-Type": "application/json" },
  })
})
