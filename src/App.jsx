import React, { useState, useEffect } from 'react'
import FlutterApp from './components/FlutterApp'
import './App.css'

function App() {
  const [message, setMessage] = useState('안녕하세요! 플러터 앱과 연동된 리액트 페이지입니다.')

  useEffect(() => {
    // 플러터 앱으로부터 메시지를 받는 리스너
    const handleFlutterMessage = (event) => {
      if (event.data && event.data.type === 'flutter-message') {
        setMessage(event.data.message)
      }
    }

    window.addEventListener('message', handleFlutterMessage)

    // 글로벌 함수로 등록하여 플러터에서 호출할 수 있게 함
    window.updateReactMessage = (newMessage) => {
      setMessage(newMessage)
    }

    return () => {
      window.removeEventListener('message', handleFlutterMessage)
    }
  }, [])

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <div className="left-section">
          <div className="message-box">
            <h2>리액트 메시지</h2>
            <p>{message}</p>
            <div className="info">
              <small>플러터 앱에서 버튼을 눌러보세요!</small>
            </div>
          </div>
        </div>

        <div className="right-section">
          <FlutterApp />
        </div>
      </div>
    </div>
  )
}

export default App