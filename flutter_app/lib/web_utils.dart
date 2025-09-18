// Conditional imports for platform-specific implementations
export 'web_utils_stub.dart'
    if (dart.library.html) 'web_utils_web.dart';