import { useEffect, useState } from 'react';
import { APP_DESCRIPTION, APP_NAME, APP_VERSION } from "shared";
import './App.css';
import ObjectViewer from './object-viewer';

function App() {
  const [data, setData] = useState({});
  useEffect(() => {
    fetch('http://localhost:8001/api')
      .then((res) => res.json())
      .then((data) => setData(data));
  }, [])

  return (
    <>
      <div className='text-white'>
        <h1 className='text-3xl font-bold'>{APP_NAME} - {APP_VERSION}</h1>
        <p className='text-gray-300'>{APP_DESCRIPTION}</p>
      </div>
      <div className="card">
        <ObjectViewer currentObject={data} />
      </div>
    </>
  )
}

export default App
