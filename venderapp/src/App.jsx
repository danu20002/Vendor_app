import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { usePingQuery, useEchoMutation } from './store/destinationApi'

function App() {
  const [count, setCount] = useState(0)
  const { data, isLoading, isError } = usePingQuery()
  const [echo, { data: echoData, isLoading: echoLoading }] = useEchoMutation()

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
        <div style={{ marginTop: 12 }}>
          <strong>Destination ping:</strong>
          {isLoading && <div>loading...</div>}
          {isError && <div style={{ color: 'red' }}>error fetching</div>}
          {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
          <button onClick={() => echo({ hello: 'world' })} disabled={echoLoading} style={{ marginTop: 8 }}>
            Call echo
          </button>
          {echoData && <pre>{JSON.stringify(echoData, null, 2)}</pre>}
        </div>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
