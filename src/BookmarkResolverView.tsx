import { requireNativeView } from 'expo';
import * as React from 'react';

import { BookmarkResolverViewProps } from './BookmarkResolver.types';

const NativeView: React.ComponentType<BookmarkResolverViewProps> =
  requireNativeView('BookmarkResolver');

export default function BookmarkResolverView(props: BookmarkResolverViewProps) {
  return <NativeView {...props} />;
}
