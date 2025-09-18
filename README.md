# React + Flutter 웹 통합 프로젝트

리액트 앱과 플러터 웹 앱이 상호작용하는 예제 프로젝트입니다.

## 프로젝트 구조

```
hhp_temp/
├── src/                    # React 앱 소스
│   ├── components/
│   │   └── FlutterApp.jsx  # Flutter 앱 임베딩 컴포넌트
│   ├── App.jsx             # 메인 React 앱
│   └── main.jsx            # React 엔트리포인트
├── flutter_app/            # Flutter 웹 앱
│   ├── lib/
│   │   └── main.dart       # Flutter 앱 소스
│   └── web/
│       └── index.html      # Flutter 웹 HTML
├── public/
│   └── flutter/            # 빌드된 Flutter 웹 파일들
└── package.json            # React 프로젝트 설정
```

## 실행 방법

### 1. 의존성 설치

```bash
# React 의존성 설치
npm install

# Flutter 의존성 설치 (Flutter SDK 필요)
cd flutter_app
flutter pub get
cd ..
```

### 2. Flutter 웹 앱 빌드

```bash
# Windows
./build-flutter.bat

# 또는 수동으로
cd flutter_app
flutter build web --web-renderer html
xcopy /s /y build\web\* ..\public\flutter\
cd ..
```

### 3. React 앱 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.

## 기능

### React 앱 (왼쪽)
- 중앙 정렬된 레이아웃
- Flutter 앱으로부터 메시지를 받아 표시
- 그라데이션 배경과 현대적인 UI

### Flutter 앱 (오른쪽)
- 모바일 앱 형태의 UI (300x600px)
- 3개 페이지: 홈, 프로필, 설정
- 하단 네비게이션 바
- 각 페이지에서 React로 메시지 전송 버튼

### 상호작용
- Flutter 앱의 버튼 클릭 시 React 페이지의 메시지가 변경됩니다
- `window.postMessage`와 직접 함수 호출을 통한 통신

## 커스터마이징

### React 앱 메시지 변경
`src/App.jsx`의 `message` state를 수정하세요.

### Flutter 앱 UI 변경
`flutter_app/lib/main.dart`에서 각 페이지의 UI를 수정할 수 있습니다.

### 통신 메시지 변경
Flutter 앱의 `_sendMessageToReact` 함수와 React 앱의 메시지 리스너를 수정하세요.