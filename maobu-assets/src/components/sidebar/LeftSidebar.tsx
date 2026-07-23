import React from 'react';
import { ImportButton } from './ImportButton';
import { LibraryTree } from './LibraryTree';
import { CategoryTree } from './CategoryTree';
import { TagCloud } from './TagCloud';
import { StorageWidget } from './StorageWidget';

export const LeftSidebar: React.FC = () => {
  return (
    <aside className="left-sidebar">
      <ImportButton />
      <LibraryTree />
      <CategoryTree />
      <TagCloud />
      <StorageWidget />
    </aside>
  );
};
