'use server';
/**
 * @fileOverview A flow for generating calming music.
 *
 * - generateMusic - A function that returns a URL to a piece of calming music.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const MusicOutputSchema = z.object({
  media: z.string(),
});

export async function generateMusic(): Promise<z.infer<typeof MusicOutputSchema>> {
    // For the hackathon, we will use a pre-selected calming audio clip
    // to ensure reliability and avoid long generation times.
    // In a full implementation, this could use a generative music model.
    return { media: '/calm-music.mp3' };
}

// This is a placeholder for a real TTS/music generation flow.
// Due to hackathon constraints, we are providing a static file.
// The code below shows how one might implement TTS if needed.
const audioSimple = ai.defineFlow(
  {
    name: 'audioSimple',
    inputSchema: z.string(),
    outputSchema: z.any(),
  },
  async (query) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: query,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
