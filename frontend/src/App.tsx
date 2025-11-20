import React, { useEffect, useRef, useState } from 'react'

const App = () => {

  const [messages , setMessages ] = useState(["hi there","hello"]) ; 
  
  const inputRef = useRef<HTMLInputElement>(null) ; 

  const wsRef = useRef<WebSocket>(null) ; 

  useEffect(() => { 
    const ws = new WebSocket('ws://localhost:8080')
    ws.onmessage = (e) => { 
      setMessages(m => [...m , e.data]) ;  
    }
    wsRef.current = ws ; 

    ws.onopen = () => { 
      ws.send(JSON.stringify({
        type : "join" , 
        payload : {
          roomId : "red"  
        }
      }))
    }

    return () =>{ 
      ws.close() 
    }
  },[])

  const sendMessage = () => { 
    if (wsRef.current && inputRef.current ) {
      wsRef.current.send(JSON.stringify({
          type : "chat" , 
          payload : {
            message : inputRef.current.value 
        }
      }))
    }

  }

  return (
    <div className='h-screen bg-black max-w-7xl w-full flex flex-col items-center  justify-center'>
      <div className='flex flex-col p-4 items-start bg-white h-100 w-100 rounded-2xl overflow-scroll'>
        {messages.map((message , index) => (
            <span key={index} className='bg-black h-10 text-center p-2 rounded-2xl text-white mt-2'>
              {message}
            </span>
        ))}
      </div>
      <div className='bg-white w-120 mt-5 h-20 rounded-2xl flex items-center p-2 '>
        <input type="text" className='w-full placeholder:text-gray-400  border border-black p-2 h-10 rounded-2xl ml-2' placeholder='Type to chat ...' ref={inputRef}/> 
        <button className='m-2 bg-black text-white p-2 rounded-xl' onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}

export default App ; 