import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const body = await req.json();
    const { challengeId, userCode } = body;
    const previewOnly = body.previewOnly === true;

    if (!challengeId) {
      return new Response(JSON.stringify({ error: 'challengeId required' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL'),
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    );

    const { data: challenge, error } = await supabase
      .from('challenges')
      .select('id, title, category, difficulty, target_code')
      .eq('id', challengeId)
      .single();

    if (error || !challenge) {
      return new Response(JSON.stringify({ error: 'Challenge not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const targetCode = atob(challenge.target_code);

    // Mode preview only — kembalikan HTML untuk di-render iframe
    if (previewOnly) {
      return new Response(JSON.stringify({ targetPreview: targetCode }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Mode scoring
    if (!userCode) {
      return new Response(JSON.stringify({ error: 'userCode required for scoring' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const prompt = `You are a fair and encouraging web development teacher scoring a student's UI work.

IMPORTANT SCORING RULES:
- Judge based on VISUAL SIMILARITY, not code exactness.
- Be generous: minor differences should NOT reduce the score significantly.
- Score 90-100 if it looks nearly identical visually.
- Score 70-89 if mostly right with small visual gaps.
- Score below 70 only if clearly missing major visual elements.

CHALLENGE: "${challenge.title}"
CATEGORY: ${challenge.category}

TARGET CODE:
\`\`\`html
${targetCode}
\`\`\`

STUDENT'S CODE:
\`\`\`html
${userCode}
\`\`\`

Respond with ONLY valid JSON:
{
  "scores": { "layout": <0-100>, "colors": <0-100>, "typography": <0-100>, "details": <0-100> },
  "overall": <0-100>,
  "feedback": "<2-3 sentences, encouraging>",
  "topFix": "<single most visible thing to improve>"
}`;

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${Deno.env.get('GROQ_API_KEY')}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 600,
        temperature: 0.3,
        messages: [
          { role: 'system', content: 'You are a web development teacher. Always respond with valid JSON only, no markdown.' },
          { role: 'user', content: prompt },
        ],
      }),
    });

    const groqData = await groqRes.json();
    const raw = groqData.choices?.[0]?.message?.content || '';
    const clean = raw.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);

    return new Response(JSON.stringify({
      scores: parsed.scores,
      overall: parsed.overall,
      feedback: parsed.feedback,
      topFix: parsed.topFix,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal server error', detail: String(err) }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});