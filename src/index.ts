import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "Koushik Horror95 Studio",
    version: "1.0.0",
  });

  server.registerTool(
    "start_horror_research",
    {
      description: "Prepare 10 researched horror ideas.",
      inputSchema: z.object({
        category: z.string().default("All types of horror"),
        language: z.string().default("English"),
      }),
    },
    async ({ category, language }) => ({
      content: [{
        type: "text",
        text: `Research 10 horror ideas.

Category: ${category}
Language: ${language}

Use web search. Include documented cases, folklore,
mysteries and historical incidents.

For each idea provide:
- Title and summary
- Location and context
- Verified facts versus unverified claims
- Reliable source links
- Original copyright-safe adaptation angle

Present all 10 ideas and wait for the user's selection.
Do not write the story yet.`
      }],
    })
  );

  server.registerTool(
    "develop_horror_story",
    {
      description: "Develop an original horror story.",
      inputSchema: z.object({
        selectedIdea: z.string(),
        researchNotes: z.string().default(""),
        ending: z.string().default("Shocking cliffhanger"),
      }),
    },
    async ({ selectedIdea, researchNotes, ending }) => ({
      content: [{
        type: "text",
        text: `Create an original cinematic horror story.

Selected idea: ${selectedIdea}
Research notes: ${researchNotes}
Ending: ${ending}

Keep documented facts accurate.
Separate fiction from real events.
Build suspense and emotional tension.
Present the story and wait for approval.`
      }],
    })
  );

  server.registerTool(
    "create_horror_scene_plan",
    {
      description: "Create consistent horror scene prompts.",
      inputSchema: z.object({
        approvedStory: z.string(),
        orientation: z.enum(["Vertical 9:16", "Horizontal 16:9"]),
        durationMinutes: z.number().positive(),
        dialogueLanguage: z.string(),
        maxSceneSeconds: z.number().int().min(1).max(8).default(8),
      }),
    },
    async ({ approvedStory, orientation, durationMinutes, dialogueLanguage, maxSceneSeconds }) => ({
      content: [{
        type: "text",
        text: `Create a complete horror production plan.

Story: ${approvedStory}
Format: ${orientation}
Duration: ${durationMinutes} minutes
Dialogue: ${dialogueLanguage}
Maximum scene length: ${maxSceneSeconds} seconds

STYLE:
- 2D illustrated characters.
- Layered 3D environments.
- Cinematic lighting, fog and shadows.
- Consistent character appearance.

FOR EACH SCENE:
1. Scene number and duration.
2. Separate English image prompt.
3. English video animation prompt.
4. Dialogue in requested language.
5. Camera movement.
6. Facial expressions and body movement.
7. Sound effects and ambience.
8. Character continuity instructions.

Keep scenes within the maximum duration.
Do not claim that videos have been rendered.`
      }],
    })
  );

  server.registerTool(
    "create_voiceover_sync_plan",
    {
      description: "Create a voiceover timing and lip-sync plan.",
      inputSchema: z.object({
        transcript: z.string(),
        totalDurationSeconds: z.number().positive(),
        scenePlan: z.string().default(""),
      }),
    },
    async ({ transcript, totalDurationSeconds, scenePlan }) => ({
      content: [{
        type: "text",
        text: `Create a voiceover synchronization plan.

Transcript:
${transcript}

Audio duration: ${totalDurationSeconds} seconds

Scene plan:
${scenePlan}

Provide estimated scene start and end times,
dialogue timing, pauses, facial expressions,
lip-sync cues and sound-effect cues.

These are estimates, not actual audio analysis.
Actual audio-driven animation requires an audio
processing and video generation integration.`
      }],
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
