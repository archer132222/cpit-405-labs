import { useState, useEffect } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function Home() {

  const [longUrl, setLongUrl] = useState('')
  const [customName, setCustomName] = useState('')
  const [shortCode, setShortCode] = useState('')






  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')

    if (code) {
      const savedUrl = localStorage.getItem(code)

      if (savedUrl) {
        window.location.replace(savedUrl)
      }
    }
  }, [])




  function handleSubmit(event) {
    event.preventDefault()

    const code = customName.trim() || Math.random().toString(36).slice(2, 8)

    if (localStorage.getItem(code) !== null) {
      alert('This short name is already taken. Choose another one.')
      return
    }

    localStorage.setItem(code, longUrl)

    setShortCode(code)


    console.log('Long URL:', longUrl)
    console.log('Custom name:', customName)
  }


  return (
    <div>
      <h1>Link Shrinker</h1>
      <p>Turn long URLs into short links.</p>

        <br></br>
        <br></br>


      <form onSubmit={handleSubmit}>
        <label htmlFor="longUrl">Long URL: </label>
        <input
          id="longUrl"
          type="url"
          placeholder="https://example.com/a-long-link"
          required
          value={longUrl}
          onChange={(event) => setLongUrl(event.target.value)}
        />

        <br></br>
        <br></br>

        <label htmlFor="customName">Custom name (optional): </label>
        <input id="customName" type="text" placeholder="my-link" value={customName} onChange={(event) => setCustomName(event.target.value)} />

        <br></br>
        <br></br>
        <button type="submit">Shorten URL</button>
      </form>

      {shortCode && (
        <p>
          Your shortened link:{' '}
          <a
            href={`${window.location.origin}${window.location.pathname}?code=${encodeURIComponent(shortCode)}#/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {`${window.location.origin}${window.location.pathname}?code=${encodeURIComponent(shortCode)}#/`}
          </a>
        </p>
      )}


    </div>
  )
}



export default Home