#!/usr/bin/env node
import { execSync } from 'child_process';
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🚀 Building React + Flutter for deployment...\n');

// 1. Flutter 웹 빌드
console.log('📱 Building Flutter web app...');
try {
  execSync('cd flutter_app && fvm flutter build web --base-href /flutter/', { stdio: 'inherit' });
  console.log('✅ Flutter build completed\n');
} catch (error) {
  console.error('❌ Flutter build failed:', error.message);
  process.exit(1);
}

// 2. React 빌드
console.log('⚛️ Building React app...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ React build completed\n');
} catch (error) {
  console.error('❌ React build failed:', error.message);
  process.exit(1);
}

// 3. Flutter 파일을 React dist에 복사
console.log('📁 Copying Flutter files to React dist...');
try {
  // dist/flutter 디렉토리 생성
  mkdirSync(resolve(__dirname, 'dist/flutter'), { recursive: true });

  // Flutter 빌드 파일들을 React dist/flutter에 복사
  execSync('cp -r flutter_app/build/web/* dist/flutter/', { stdio: 'inherit' });
  console.log('✅ Flutter files copied to dist/flutter\n');
} catch (error) {
  console.error('❌ File copy failed:', error.message);
  process.exit(1);
}

// 4. base href 다시 확인 및 수정
console.log('🔧 Fixing base href for deployment...');
try {
  const indexPath = resolve(__dirname, 'dist/flutter/index.html');
  let indexContent = readFileSync(indexPath, 'utf8');

  // base href가 올바르게 설정되어 있는지 확인
  if (!indexContent.includes('<base href="/flutter/">')) {
    indexContent = indexContent.replace(
      /<base href="[^"]*">/,
      '<base href="/flutter/">'
    );
    writeFileSync(indexPath, indexContent);
    console.log('✅ Base href fixed for deployment');
  } else {
    console.log('✅ Base href already correct');
  }
} catch (error) {
  console.error('❌ Base href fix failed:', error.message);
}

// 5. 배포 가이드 출력
console.log('\n🎉 Build completed successfully!');
console.log('\n📋 Deployment Instructions:');
console.log('1. Upload the entire "dist" folder to your static server');
console.log('2. Configure your server to serve:');
console.log('   - Main React app: /');
console.log('   - Flutter app: /flutter/');
console.log('3. Test the deployment by visiting your domain');
console.log('\n🌐 The React app will automatically load Flutter from /flutter/ path');
console.log('✨ Both apps will work seamlessly together!');