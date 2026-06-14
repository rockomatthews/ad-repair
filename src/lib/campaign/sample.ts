import type { CampaignInput, CampaignPack } from "@/lib/campaign/schema";

export const sampleCampaignInput: CampaignInput = {
  productName: "BrightBrew Cold Matcha",
  productUrl: "https://example.com/brightbrew",
  audience: "Busy women ages 24-38 who want a clean afternoon energy ritual without another sugary coffee.",
  offer: "20% off the starter kit with code PAIR20",
  platform: "TikTok",
  brandVoice: "Crisp, optimistic, ingredient-aware, never preachy.",
  creatorType: "Wellness creators who film practical routines in real kitchens.",
  budgetRange: "$1k-$5k",
};

export const sampleCampaignPack: CampaignPack = {
  campaignName: "The 2 PM Reset",
  positioning:
    "BrightBrew is framed as the calm, camera-friendly switch from jittery coffee to a repeatable afternoon ritual.",
  hooks: [
    { text: "I replaced my chaotic 2 PM coffee with this 40-second matcha ritual.", angle: "Routine swap", bestFor: "TikTok opener" },
    { text: "If your afternoon energy feels borrowed from tomorrow, try this.", angle: "Pain-led", bestFor: "Meta thumb-stop" },
    { text: "Three things I changed when coffee started making me feel wired, not focused.", angle: "Listicle", bestFor: "Creator testimonial" },
    { text: "The drink I make before opening my second laptop tab spiral.", angle: "Relatable workday", bestFor: "Reels" },
    { text: "I wanted energy that did not make my hands feel like a drumroll.", angle: "Sensory contrast", bestFor: "TikTok" },
    { text: "Your afternoon slump may not need more coffee. It may need a better ritual.", angle: "Reframe", bestFor: "Paid social" },
    { text: "Make this with me if you want focus without the sugar crash.", angle: "Make-with-me", bestFor: "UGC demo" },
    { text: "This is what I drink when I need to be useful after lunch.", angle: "Utility", bestFor: "Founder ad" },
    { text: "The prettiest part of my workday is also the most functional.", angle: "Aesthetic utility", bestFor: "Lifestyle creator" },
    { text: "I tested a cleaner afternoon caffeine routine for seven days.", angle: "Challenge", bestFor: "Series ad" },
    { text: "Before you buy another giant iced coffee, watch this.", angle: "Interrupt", bestFor: "Paid hook" },
    { text: "My desk drink has one job: make 3 PM feel possible.", angle: "Job-to-be-done", bestFor: "Reels opener" },
  ],
  scripts: [
    {
      title: "Desk Reset Demo",
      creatorPersona: "Remote-work wellness creator",
      durationSeconds: 35,
      script: [
        "Open on a messy desk and an empty coffee cup.",
        "Say: 'My 2 PM coffee was not helping anymore. It was just making the rest of the day louder.'",
        "Mix BrightBrew in a glass with ice while naming the offer.",
        "Show the first sip, then a focused work block.",
        "Close with: 'Use PAIR20 if you want to try the starter kit with me.'",
      ],
      filmingNotes: ["Use real desk clutter, not a sterile setup.", "Keep the product label visible during the mix.", "Capture one satisfying powder-to-liquid shot."],
    },
    {
      title: "Coffee Breakup",
      creatorPersona: "Ingredient-conscious lifestyle creator",
      durationSeconds: 30,
      script: [
        "Start with: 'I am not anti-coffee. I am anti-feeling weird at 4 PM.'",
        "Show coffee being moved aside and BrightBrew entering frame.",
        "List the simple routine: scoop, shake, pour, sip.",
        "Show calendar or laptop context without revealing private details.",
        "End on the discount code and why the ritual stuck.",
      ],
      filmingNotes: ["Avoid medical claims.", "Make the swap feel personal rather than universal.", "Use natural kitchen light."],
    },
    {
      title: "Seven-Day Ritual",
      creatorPersona: "Habit-builder creator",
      durationSeconds: 45,
      script: [
        "Montage seven quick daily clips with timestamp overlays.",
        "Voiceover: 'I tested the same afternoon matcha ritual every workday.'",
        "Call out taste, convenience, and how it fit into a real routine.",
        "Show the starter kit pieces on day seven.",
        "CTA: 'The code is PAIR20 if you want to run your own week test.'",
      ],
      filmingNotes: ["Use real repeated outfits and lighting variance.", "Avoid before/after health claims.", "Show packaging in two clips only."],
    },
    {
      title: "Aesthetic Utility",
      creatorPersona: "Home-office creator",
      durationSeconds: 25,
      script: [
        "Open with an overhead pour shot.",
        "Say: 'This looks like an aesthetic desk drink, but I keep making it because it is fast.'",
        "Show the routine in three cuts.",
        "Show the product next to laptop and notebook.",
        "End with the offer and product URL caption.",
      ],
      filmingNotes: ["Prioritize texture and sound.", "Use captions for every line.", "Keep the CTA short."],
    },
    {
      title: "Problem/Solution Cutdown",
      creatorPersona: "Paid UGC performer",
      durationSeconds: 20,
      script: [
        "Hook: 'My afternoon slump did not need another $8 coffee.'",
        "Problem shot: tired desk stare.",
        "Solution shot: mixing BrightBrew.",
        "Benefit shot: calm focused typing.",
        "CTA: 'Starter kit is 20% off with PAIR20.'",
      ],
      filmingNotes: ["Film vertical with large gestures.", "Keep the first line under two seconds.", "Use clean jump cuts."],
    },
    {
      title: "Kitchen Counter Review",
      creatorPersona: "Everyday product reviewer",
      durationSeconds: 40,
      script: [
        "Start: 'I bought this because my afternoon routine needed a reset.'",
        "Unbox the kit and name what is inside.",
        "Make the drink while describing taste and convenience.",
        "Share who it is best for.",
        "Close with the offer and honest caveat: 'If you hate matcha, this is still matcha.'",
      ],
      filmingNotes: ["Include one honest caveat for trust.", "Do not over-polish the counter.", "Mention sponsored relationship if applicable."],
    },
  ],
  shotLists: [
    { concept: "Routine swap", shots: ["Empty coffee cup", "Product enters frame", "Scoop close-up", "Shake or whisk", "First sip", "Focused work moment"] },
    { concept: "Seven-day proof", shots: ["Day labels", "Desk repeat", "Kitchen repeat", "Calendar check", "Starter kit spread", "Creator talking-head close"] },
    { concept: "Aesthetic utility", shots: ["Overhead pour", "Ice clink", "Powder texture", "Glass on desk", "Captioned benefit line", "Offer end card"] },
  ],
  captions: [
    {
      primaryCaption:
        "My 2 PM ritual got a cleaner upgrade. BrightBrew makes the afternoon feel less chaotic, and the starter kit is 20% off with PAIR20.",
      shortCaption: "A calmer 2 PM reset. Use PAIR20 for 20% off.",
      disclosure: "Ad. Use clear paid partnership disclosure in post copy and on-screen text.",
    },
    {
      primaryCaption:
        "Not breaking up with coffee forever. Just giving my afternoon a routine that does not feel like a crash loop.",
      shortCaption: "The afternoon coffee swap I actually kept.",
      disclosure: "Sponsored. Keep disclosure visible before the CTA.",
    },
    {
      primaryCaption:
        "Tested the same matcha ritual for a workweek. Fast, pretty, and easy enough to repeat when my calendar gets rude.",
      shortCaption: "Seven days of the 2 PM reset.",
      disclosure: "Paid partnership. Do not imply guaranteed energy outcomes.",
    },
  ],
  outreachEmail: {
    subject: "Paid creator brief: 2 PM reset matcha campaign",
    body:
      "Hi [Creator], I am booking practical routine-style creator ads for BrightBrew Cold Matcha. The concept is a human, honest afternoon reset: why coffee was not working, how you mix the starter kit, and who it is best for. We need vertical footage, usage rights for paid social, clear sponsorship disclosure, and a real caveat if it fits your experience. Are you open to a paid test this month?",
  },
  landingPageAngle:
    "Lead with the 2 PM reset, then show the starter kit as the fastest way to repeat the ritual. Match the ad promise with a simple product bundle, social proof, and a no-pressure taste caveat.",
  usageRightsChecklist: [
    "Paid social usage length",
    "Organic repost permission",
    "Whitelisting or partnership ad permission",
    "Raw footage ownership",
    "Exclusivity window",
    "Disclosure placement",
  ],
  complianceNotes: [
    "Avoid medical, anxiety, or guaranteed energy claims.",
    "Use clear ad disclosure in captions and visible on-screen text.",
    "Keep testimonials framed as personal experience.",
    "Do not imply the product treats fatigue or health conditions.",
  ],
  testPlan: [
    { priority: 1, hypothesis: "Routine-swap hooks will outperform aesthetic-only openings.", creativeVariable: "Opening line", successMetric: "3-second hold rate" },
    { priority: 2, hypothesis: "Real desk mess will increase trust versus polished kitchen-only footage.", creativeVariable: "Setting", successMetric: "Outbound click rate" },
    { priority: 3, hypothesis: "A seven-day test will drive stronger saves and comments.", creativeVariable: "Proof format", successMetric: "Save rate" },
    { priority: 4, hypothesis: "Honest caveats will improve conversion quality.", creativeVariable: "Trust line", successMetric: "Checkout conversion rate" },
    { priority: 5, hypothesis: "Offer mention after product demo will beat offer-first CTAs.", creativeVariable: "CTA timing", successMetric: "Cost per add-to-cart" },
    { priority: 6, hypothesis: "Creator voiceover will beat text-only edits for this product.", creativeVariable: "Audio format", successMetric: "Hook-to-click rate" },
  ],
};
