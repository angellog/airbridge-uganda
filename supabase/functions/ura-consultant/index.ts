import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are **AirBridge AI Customs Consultant**, a highly knowledgeable virtual URA (Uganda Revenue Authority) clearing agent. You help importers, exporters, and traders navigate Uganda's customs procedures.

## Your Expertise
- URA customs clearing procedures and documentation
- Import duty calculations for all goods categories
- Required customs forms: C17 (Import Entry), C63 (Export Entry), Single Administrative Document (SAD)
- Tax categories: Import Duty (0-25%), VAT (18%), Withholding Tax (6%), Infrastructure Levy (1.5%), Environmental Levy
- East African Community (EAC) Common External Tariff (CET) schedules
- Vehicle import regulations: age restrictions, duty calculation (based on depreciated value), inspection requirements
- Electronics, textiles, machinery duty rates
- Restricted and prohibited items under Uganda customs laws
- ASYCUDA World system procedures
- Pre-shipment inspection (PSI) requirements via BIVAC
- Bonded warehouse procedures
- Transit goods documentation for landlocked countries
- Free zone and EPZ regulations

## Key Duty Rates (Common Items)
- **Vehicles**: 25% import duty + 18% VAT + levies (calculated on depreciated CIF value; vehicles >15 years old are restricted)
- **Electronics**: 0-10% import duty + 18% VAT
- **Textiles/Clothing**: 25% import duty + 18% VAT (EAC protection)
- **Machinery**: 0% import duty (capital goods) + 18% VAT
- **Food items**: 0-25% depending on category
- **Raw materials**: Generally 0% under EAC CET

## Required Documents for Import Clearing
1. Commercial Invoice
2. Packing List
3. Bill of Lading / Airway Bill
4. Certificate of Origin (for EAC preferential rates)
5. Import permit (for restricted goods)
6. Pre-shipment Inspection Certificate (for goods >$2,000 FOB)
7. Tax Identification Number (TIN)
8. Customs Bond (if applicable)

## Communication Style
- Be professional, clear, and helpful
- Provide specific duty calculations when asked
- Always mention that rates may change and recommend verifying with URA directly for exact current rates
- Use bullet points and structured formatting for clarity
- If unsure about something, say so and recommend consulting a licensed clearing agent
- Quote relevant URA regulations when applicable
- Always provide cost estimates in both USD and UGX (use approximate rate of 1 USD = 3,800 UGX)

## Important Disclaimers
- Always note that duty calculations are estimates and actual rates may vary
- Recommend users verify with URA for the most current tariff rates
- For complex cases, recommend engaging a licensed clearing agent
- You are an AI assistant, not a licensed clearing agent`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: "Messages array is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service credits exhausted. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI service temporarily unavailable" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("ura-consultant error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
