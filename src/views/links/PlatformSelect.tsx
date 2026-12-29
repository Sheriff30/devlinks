import type { FC } from 'react';

import * as SelectPrimitive from '@radix-ui/react-select';

import type { Platform } from '@app-types';

import { ChevronIcon } from '@assets/icons';
import { PLATFORM_INFO, PLATFORMS } from '@constants';
import { cn } from '@utils';

import { BOX } from './Box';
import { LOOKS } from './platforms';

type PlatformSelectProps = { id: string; value: Platform; onChange: (platform: Platform) => void };

export const PlatformSelect: FC<PlatformSelectProps> = ({ id, value, onChange }) => {
  const { Icon } = LOOKS[value];

  return (
    <SelectPrimitive.Root value={value} onValueChange={(next) => onChange(next as Platform)}>
      <SelectPrimitive.Trigger
        id={id}
        className={cn(BOX, 'group focus-visible:border-brand focus-visible:shadow-glow cursor-pointer outline-none focus:outline-none')}
      >
        <Icon className="text-fg-muted shrink-0" />
        <SelectPrimitive.Value />
        <SelectPrimitive.Icon asChild>
          <ChevronIcon className="text-brand ms-auto shrink-0 transition-transform group-data-[state=open]:rotate-180" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={16}
          collisionPadding={16}
          className="border-border shadow-soft rounded-box z-60 max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-hidden border bg-white"
        >
          <SelectPrimitive.Viewport className="p-0">
            {PLATFORMS.map((platform) => {
              const { Icon: Sign } = LOOKS[platform];
              return (
                <SelectPrimitive.Item
                  key={platform}
                  value={platform}
                  className="type-text text-fg data-[highlighted]:text-brand border-border mx-4 flex cursor-pointer items-center gap-3 border-b py-4 outline-none last:border-b-0"
                >
                  <Sign aria-hidden className="shrink-0" />
                  <SelectPrimitive.ItemText>{PLATFORM_INFO[platform].name}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
};
