import { WebSocketServer , WebSocket } from 'ws' ; 

const wss = new WebSocketServer({port : 8080}) ; 

interface User { 
    socket : WebSocket ; 
    room : string ;  
}

let allSockets : User[] = [] ; 

wss.on('connection',(ws) => { 
    ws.on('message',(message) => { 
        // @ts-ignore
        const parsedMessage = JSON.parse(message) ; 
        if(parsedMessage.type === 'join') { 
            console.log('user joined room' + parsedMessage.payload.roomId) ; 
            allSockets.push({
                socket : ws , 
                room : parsedMessage.payload.roomId 
            })
        }
        console.log(allSockets)

        if(parsedMessage.type === 'chat') { 
            console.log("user wants to chat")
            const currentUserRoom = allSockets.find((u) => u.socket === ws)?.room ; 
            
            allSockets.forEach((u) => { if (u.room === currentUserRoom) u.socket.send(parsedMessage.payload.message); }) ;  
        }
    })
})

// {
//     "type" : "chat" , 
//     "payload" : { 
//         "message" : "hi there red room people" 
//     }
// }
// {
//     "type" : "join" , 
//     "payload" : { 
//         "roomId" : "red" 
//     }
// }