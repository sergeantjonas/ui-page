/** Made by `build/facts.ts` from the package that is installed. */
declare module 'virtual:facts' {
  export const version: string;
  /** The names under which a project imports them. */
  export const parts: string[];
  /** In bytes, compressed and without React. A part is weighed on its own. */
  export const sizes: { script: number; styles: number; parts: Record<string, number> };
  /** Each with its file as it is. */
  export const looks: { name: string; css: string }[];
}

declare module 'virtual:icons' {
  /** The name under which a project imports it, and its drawing. */
  export const icons: [name: string, path: import('@vyoh/ui/icons').IconPath][];
}
