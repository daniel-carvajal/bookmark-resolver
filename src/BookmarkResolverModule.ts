import { requireNativeModule } from 'expo';

declare class BookmarkResolverModule {
  resolve(bookmark: string): Promise<string>;
  release(uri: string): Promise<boolean>;
}

export default requireNativeModule<BookmarkResolverModule>('BookmarkResolver');