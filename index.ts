// Reexport the native module. On web, it will be resolved to BookmarkResolverModule.web.ts
// and on native platforms to BookmarkResolverModule.ts
export { default } from './src/BookmarkResolverModule';
export { default as BookmarkResolverView } from './src/BookmarkResolverView';
export * from  './src/BookmarkResolver.types';
