import * as React from 'react';

import { BookmarkResolverViewProps } from './BookmarkResolver.types';

export default function BookmarkResolverView(props: BookmarkResolverViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
