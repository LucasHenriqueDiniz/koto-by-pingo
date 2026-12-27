import type { Plugin } from "vite";

/** Replaces exactly `count` matches, or throws: an index.html that changed shape must fail the build. */
function replaceExactly(html: string, pattern: RegExp, replacement: string, count: number, what: string): string {
  const found = html.match(pattern)?.length ?? 0;
  if (found !== count) throw new Error(`android-shell: expected ${count} ${what} in index.html, found ${found}`);
  return html.replace(pattern, replacement);
}

/**
 * Turns the site's index.html into the one inside the Android app (`--mode android`).
 *
 * - The entry is main.android.tsx, which builds the Android adapters instead of the site's.
 * - The AdSense loader goes: the app's ads are AdMob's, and the app must not load AdSense.
 */
export function androidShell(): Plugin {
  return {
    name: "android-shell",
    enforce: "pre",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        let shell = html;
        shell = replaceExactly(shell, /\/src\/main\.tsx/g, "/src/main.android.tsx", 1, "entry script");
        shell = replaceExactly(shell, /\s*<script async src="https:\/\/pagead2[^>]*><\/script>/g, "", 1, "AdSense loader");
        // A canonical or alternate link only names the site's address; every other remote src or href
        // would be fetched when the app opens.
        const remote = (shell.match(/<[^>]+(?:src|href)="https?:[^"]*"[^>]*>/g) ?? []).find(
          tag => !/\brel="(?:canonical|alternate)"/.test(tag),
        );
        if (remote) throw new Error(`android-shell: index.html still loads ${remote} from the network`);
        return shell;
      },
    },
  };
}
