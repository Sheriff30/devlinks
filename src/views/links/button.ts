import { cva } from 'class-variance-authority';

/** The design system's two buttons. */
export const button = cva(
  'type-strong focus-ring rounded-box flex h-14 shrink-0 cursor-pointer items-center justify-center gap-2 px-6 whitespace-nowrap transition disabled:pointer-events-none disabled:opacity-25',
  {
    variants: {
      look: {
        full: 'bg-brand hover:bg-brand-soft hover:text-fg hover:shadow-glow text-white',
        line: 'text-brand border-brand hover:bg-brand-wash border bg-white',
      },
    },
    defaultVariants: { look: 'full' },
  },
);
