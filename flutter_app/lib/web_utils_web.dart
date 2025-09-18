// Web-specific implementation
import 'dart:html' as html;

class WebUtils {
  static void sendMessageToReact(String message) {
    try {
      // React 앱의 글로벌 함수 호출
      html.window.parent?.postMessage({
        'type': 'flutter-message',
        'message': message,
      }, '*');

      // 또는 직접 함수 호출 (window.updateReactMessage가 정의되어 있다면)
      final js = html.window.parent;
      if (js != null) {
        try {
          (js as dynamic).updateReactMessage(message);
        } catch (e) {
          print('Direct function call failed: $e');
        }
      }
    } catch (e) {
      print('Message sending failed: $e');
    }
  }
}