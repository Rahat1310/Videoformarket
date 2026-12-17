import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Local files block rendering until loaded; no font-server dependency.
for (const weight of ['400', '500', '600', '700', '800']) {
  loadFont({family: 'Plus Jakarta Sans', url: staticFile('campaign/fonts/PlusJakartaSans-Latin.woff2'), weight});
  loadFont({family: 'Inter', url: staticFile('campaign/fonts/Inter-Latin.woff2'), weight});
  loadFont({family: 'Sora', url: staticFile('campaign/fonts/Sora-Latin.woff2'), weight});
}
export const fonts = {headline: 'Sora', body: 'Inter'} as const;
