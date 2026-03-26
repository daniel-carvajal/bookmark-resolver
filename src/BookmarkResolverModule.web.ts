import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './BookmarkResolver.types';

type BookmarkResolverModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class BookmarkResolverModule extends NativeModule<BookmarkResolverModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(BookmarkResolverModule, 'BookmarkResolverModule');
