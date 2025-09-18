import React from 'react'
import './FlutterApp.css'

const FlutterApp = () => {
  return (
    <div className="flutter-app-container">
      <iframe
        src="/flutter/index.html"
        className="flutter-embed"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          borderRadius: '12px',
          overflow: 'hidden'
        }}
        title="Flutter App"
      />
    </div>
  )
}

export default FlutterApp