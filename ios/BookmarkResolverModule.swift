import ExpoModulesCore

public class BookmarkResolverModule: Module {
  public func definition() -> ModuleDefinition {
    Name("BookmarkResolver")

    AsyncFunction("resolve") { (bookmark: String, promise: Promise) in
      guard let data = Data(base64Encoded: bookmark) else {
        promise.reject("ERR_INVALID", "Invalid bookmark data")
        return
      }

      var isStale = false
      do {
        let url = try URL(
          resolvingBookmarkData: data,
          options: [],
          relativeTo: nil,
          bookmarkDataIsStale: &isStale
        )

        let accessing = url.startAccessingSecurityScopedResource()
        if !accessing {
          print("BookmarkResolver: startAccessing returned false, trying anyway")
        }

        promise.resolve(url.absoluteString)
      } catch {
        promise.reject("ERR_RESOLVE", error.localizedDescription)
      }
    }

    AsyncFunction("release") { (uri: String, promise: Promise) in
      guard let url = URL(string: uri) else {
        promise.resolve(false)
        return
      }
      url.stopAccessingSecurityScopedResource()
      promise.resolve(true)
    }
  }
}