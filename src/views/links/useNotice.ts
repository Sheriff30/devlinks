import { useToast } from '@hooks/shared';

const DARK = 'bg-fg rounded-panel shadow-soft border-0 [&_*]:text-canvas';

/** The design's dark note at the bottom of the window. */
export const useNotice = () => {
  const { toast } = useToast();
  const show = (title: string, tone: 'success' | 'danger') => toast({ title, tone, position: 'bottom-center', className: DARK });
  return { say: (text: string) => show(text, 'success'), warn: (text: string) => show(text, 'danger') };
};
