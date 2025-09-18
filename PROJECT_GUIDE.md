# React + Flutter 웹 통합 프로젝트 가이드

## 📋 프로젝트 개요

이 프로젝트는 **React 웹 애플리케이션에 Flutter 웹 앱을 임베딩**하여 상호작용하는 하이브리드 웹 애플리케이션입니다. 하나의 Flutter 코드베이스로 웹과 모바일을 모두 지원하며, React와 실시간 메시지 교환이 가능합니다.

### 🎯 주요 기능
- ✅ React 앱에 Flutter 웹 앱 임베딩 (iframe 방식)
- ✅ React ↔ Flutter 양방향 메시지 통신
- ✅ 하나의 Flutter 코드로 웹/Android/iOS 모두 지원
- ✅ 정적 서버 배포 완벽 지원
- ✅ 서브디렉토리 배포 지원

## 🏗 프로젝트 구조

```
hhp_temp/
├── public/flutter/          # Flutter 웹 빌드 파일들 (React에서 사용)
├── src/                     # React 소스 코드
│   ├── components/
│   │   └── FlutterApp.jsx   # Flutter 임베딩 컴포넌트
│   ├── App.jsx             # React 메인 앱
│   └── main.jsx            # React 엔트리포인트
├── flutter_app/            # Flutter 프로젝트
│   ├── lib/
│   │   ├── main.dart       # Flutter 메인 앱
│   │   ├── web_utils.dart  # 플랫폼별 웹 통신 래퍼
│   │   ├── web_utils_web.dart      # 웹 전용 통신 구현
│   │   └── web_utils_stub.dart     # 모바일용 스텁 구현
│   ├── web/                # Flutter 웹 설정
│   ├── android/            # Android 프로젝트
│   └── ios/                # iOS 프로젝트
├── build-for-deployment.js # 배포용 통합 빌드 스크립트
├── package.json            # React 의존성 및 스크립트
└── vite.config.js          # Vite 설정
```

## 🛠 개발 환경 설정

### 필수 요구사항
- Node.js 18+
- Flutter SDK 3.0+
- FVM (Flutter Version Management)
- Android Studio (Android 개발용)
- Xcode (iOS 개발용, macOS만)

### 설치 및 실행
```bash
# 의존성 설치
npm install
cd flutter_app && fvm flutter pub get

# 개발 서버 실행
npm run dev                                    # React 서버
cd flutter_app && fvm flutter run -d chrome   # Flutter 웹 (단독)
cd flutter_app && fvm flutter run -d android  # Flutter Android
cd flutter_app && fvm flutter run -d ios      # Flutter iOS
```

## 🐛 발생했던 주요 문제들과 해결 방법

### 1. **Flutter 웹 API 호환성 문제**
**❌ 문제:** `FlutterLoader.loadEntrypoint` deprecated 경고
```
Warning: "FlutterLoader.loadEntrypoint" is deprecated. Use "FlutterLoader.load" instead.
```

**✅ 해결:**
- Flutter `web/index.html`에서 `flutter_bootstrap.js` 사용
- 기존 수동 로딩 코드 제거

```html
<!-- Before (deprecated) -->
<script>
  _flutter.loader.loadEntrypoint({...});
</script>

<!-- After (correct) -->
<script src="flutter_bootstrap.js" async></script>
```

### 2. **다중 플랫폼 `dart:html` 충돌**
**❌ 문제:** Android/iOS 빌드 시 `dart:html` 에러
```
Error: Dart library 'dart:html' is not available on this platform.
```

**✅ 해결:** 조건부 import 패턴 구현
```dart
// web_utils.dart
export 'web_utils_stub.dart'
    if (dart.library.html) 'web_utils_web.dart';

// web_utils_web.dart (웹 전용)
import 'dart:html' as html;
class WebUtils {
  static void sendMessageToReact(String message) {
    html.window.parent?.postMessage({...}, '*');
  }
}

// web_utils_stub.dart (모바일용)
class WebUtils {
  static void sendMessageToReact(String message) {
    print('Web communication not available: $message');
  }
}
```

### 3. **iframe 경로 문제**
**❌ 문제:** iframe에서 Flutter 리소스를 잘못된 경로에서 찾음
```
GET http://localhost:3002/flutter_bootstrap.js 404 (Not Found)
```

**✅ 해결:** `<base href>` 수정
```html
<!-- Before -->
<base href="/">

<!-- After -->
<base href="/flutter/">
```

### 4. **배포 시 정적 서버 경로 문제**
**❌ 문제:** 배포 후 Flutter 리소스를 찾을 수 없음

**✅ 해결:** 자동화된 배포 빌드 시스템 구축
- `build-for-deployment.js` 스크립트 생성
- Flutter와 React를 통합 빌드하여 `dist/` 폴더에 배치
- 올바른 경로 구조로 자동 정리

## ⚡ 빌드 및 배포

### 개발용 빌드
```bash
npm run dev  # 개발 서버 (Hot reload)
```

### 배포용 빌드
```bash
npm run build:deployment  # React + Flutter 통합 빌드
```

### 로컬 배포 테스트
```bash
npm run deploy:local  # localhost:5000에서 배포 환경 테스트
```

### 배포 구조
```
dist/
├── index.html              # React 앱 메인
├── assets/                 # React 빌드 파일들
│   ├── index-[hash].js
│   └── index-[hash].css
└── flutter/                # Flutter 앱 전체
    ├── index.html          # Flutter 메인
    ├── flutter_bootstrap.js
    ├── main.dart.js
    ├── assets/
    └── canvaskit/
```

## 🚨 주의사항 및 팁

### ⚠️ 중요한 주의사항

1. **FVM 사용 필수**
   - `flutter` 대신 `fvm flutter` 명령어 사용
   - Flutter 버전 일관성 유지

2. **포트 충돌 주의**
   - React dev server는 사용 가능한 포트를 자동 할당
   - Flutter와 포트가 겹치지 않도록 주의

3. **base href 설정**
   - 배포 환경에 따라 `<base href>` 조정 필요
   - 서브디렉토리 배포 시 경로 확인

4. **CORS 이슈**
   - 개발 시 iframe 통신에서 CORS 문제 발생 가능
   - 필요시 dev server proxy 설정

### 💡 개발 팁

1. **디버깅**
   ```bash
   # Flutter 웹 단독 실행으로 이슈 격리
   cd flutter_app && fvm flutter run -d chrome --web-port 8080

   # React DevTools 사용
   # Flutter DevTools 사용 (웹에서는 제한적)
   ```

2. **빌드 최적화**
   ```bash
   # Flutter 웹 최적화 빌드
   cd flutter_app && fvm flutter build web --release --web-renderer canvaskit

   # React 번들 크기 분석
   npm run build && npx vite-bundle-analyzer dist
   ```

3. **모바일 테스트**
   ```bash
   # Android 에뮬레이터 실행 확인
   cd flutter_app && fvm flutter devices

   # Hot reload 활용
   cd flutter_app && fvm flutter run -d android --hot
   ```

## 🔗 React ↔ Flutter 통신 API

### React에서 Flutter로 메시지 보내기
```javascript
// React에서 Flutter iframe에 메시지 전송
const flutterIframe = document.querySelector('iframe[title="Flutter App"]');
flutterIframe.contentWindow.postMessage({
  type: 'react-message',
  data: 'Hello from React!'
}, '*');
```

### Flutter에서 React로 메시지 보내기
```dart
// Flutter에서 React로 메시지 전송
WebUtils.sendMessageToReact('Hello from Flutter!');

// 실제 구현 (웹에서만)
html.window.parent?.postMessage({
  'type': 'flutter-message',
  'message': message,
}, '*');
```

### React에서 메시지 수신
```javascript
// App.jsx에서 Flutter 메시지 수신
useEffect(() => {
  const handleFlutterMessage = (event) => {
    if (event.data && event.data.type === 'flutter-message') {
      setMessage(event.data.message);
    }
  };

  window.addEventListener('message', handleFlutterMessage);
  return () => window.removeEventListener('message', handleFlutterMessage);
}, []);
```

## 🚀 배포 플랫폼별 가이드

### Netlify
```bash
# Build command
npm run build:deployment

# Publish directory
dist
```

### Vercel
```json
// vercel.json
{
  "buildCommand": "npm run build:deployment",
  "outputDirectory": "dist"
}
```

### GitHub Pages
```yaml
# .github/workflows/deploy.yml
- name: Build
  run: npm run build:deployment
- name: Deploy
  uses: peaceiris/actions-gh-pages@v3
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    publish_dir: ./dist
```

## 🔧 트러블슈팅

### 일반적인 문제들

1. **Flutter 앱이 iframe에서 로드되지 않음**
   - `public/flutter/` 디렉토리에 파일이 있는지 확인
   - 브라우저 개발자 도구에서 네트워크 탭 확인
   - `base href` 설정 확인

2. **React ↔ Flutter 통신이 안됨**
   - `postMessage` API 사용 확인
   - CORS 정책 확인
   - 이벤트 리스너 등록 확인

3. **모바일 빌드 실패**
   - FVM Flutter 버전 확인
   - Android/iOS SDK 설정 확인
   - `dart:html` 조건부 import 확인

4. **배포 후 리소스 로드 실패**
   - 경로 대소문자 구분 확인
   - 서버 설정에서 SPA 라우팅 지원 확인
   - `base href` 배포 환경에 맞게 조정

### 성능 최적화

1. **Flutter 웹 최적화**
   ```bash
   # CanvasKit 렌더러 사용 (성능 우수)
   cd flutter_app && fvm flutter build web --web-renderer canvaskit

   # Tree shaking 활성화
   cd flutter_app && fvm flutter build web --tree-shake-icons
   ```

2. **React 최적화**
   ```javascript
   // FlutterApp 컴포넌트 memo화
   export default React.memo(FlutterApp);

   // 불필요한 리렌더링 방지
   const memoizedProps = useMemo(() => ({...}), [dependency]);
   ```

## 📚 참고 자료

- [Flutter Web Documentation](https://docs.flutter.dev/platform-integration/web)
- [React iframe Integration](https://reactjs.org/docs/uncontrolled-components.html)
- [Vite Configuration](https://vitejs.dev/config/)
- [Flutter Platform Integration](https://docs.flutter.dev/platform-integration)

---

> **마지막 업데이트:** 2025-09-18
> **프로젝트 버전:** 1.0.0
> **작성자:** Isaac

이 가이드는 프로젝트 개발 과정에서 겪었던 모든 문제들과 해결 방법을 기록한 것입니다. 향후 유지보수나 확장 시 참고하시기 바랍니다.