import type { ComponentProps, FC } from 'react';

import { MailIcon, LockIcon } from '@assets/icons';
import { cn } from '@utils';
import { Box } from '@views/links/Box';

const ICONS = { email: <MailIcon />, password: <LockIcon /> } as const;

type AuthFieldProps = ComponentProps<'input'> & { id: string; label: string; type: keyof typeof ICONS; error?: string };

/** The design's sign-in field. */
export const AuthField: FC<AuthFieldProps> = ({ id, label, type, error, ...props }) => (
  <div>
    <label htmlFor={id} className={cn('type-small mb-2 block', error ? 'text-danger' : 'text-fg')}>
      {label}
    </label>
    <Box id={id} type={type} dir="ltr" icon={ICONS[type]} error={error} {...props} />
  </div>
);
