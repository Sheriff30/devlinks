import type { FC } from 'react';

import {
  type Announcements,
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  type UniqueIdentifier,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';

import type { Link } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { PLATFORM_INFO } from '@constants';

import { LinkCard } from './LinkCard';

type LinkListProps = { links: Link[]; errors: Record<string, string>; onChange: (links: Link[]) => void };

/** The links in their order, which dragging changes: by mouse, by finger or by keyboard. */
export const LinkList: FC<LinkListProps> = ({ links, errors, onChange }) => {
  const { t } = useAppTranslation('links');
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const placeOf = (id: UniqueIdentifier) => links.findIndex((link) => link.id === id);
  const nameOf = (id: UniqueIdentifier) => {
    const link = links[placeOf(id)];
    return link && PLATFORM_INFO[link.platform].name;
  };
  const say = (key: 'up' | 'over' | 'down', id: UniqueIdentifier, place: UniqueIdentifier) =>
    t(`drag.${key}`, { name: nameOf(id), number: placeOf(place) + 1 });
  const announcements: Announcements = {
    onDragStart: ({ active }) => say('up', active.id, active.id),
    onDragOver: ({ active, over }) => (over ? say('over', active.id, over.id) : undefined),
    onDragEnd: ({ active, over }) => say('down', active.id, over?.id ?? active.id),
    onDragCancel: ({ active }) => t('drag.cancel', { name: nameOf(active.id) }),
  };

  const handleEnd = ({ active, over }: DragEndEvent) => {
    if (over && over.id !== active.id) onChange(arrayMove(links, placeOf(active.id), placeOf(over.id)));
  };
  const handleLink = (changed: Link) => onChange(links.map((link) => (link.id === changed.id ? changed : link)));
  const handleRemove = (gone: string) => onChange(links.filter(({ id }) => id !== gone));

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      accessibility={{ announcements, screenReaderInstructions: { draggable: t('drag.help') } }}
      onDragEnd={handleEnd}
    >
      <SortableContext items={links} strategy={verticalListSortingStrategy}>
        <ol className="flex flex-col gap-6">
          {links.map((link, index) => (
            <LinkCard
              key={link.id}
              link={link}
              number={index + 1}
              error={errors[link.id]}
              onChange={handleLink}
              onRemove={() => handleRemove(link.id)}
            />
          ))}
        </ol>
      </SortableContext>
    </DndContext>
  );
};
