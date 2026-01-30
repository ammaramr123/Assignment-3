const { log, error } = require('node:console');
const fs = require('node:fs');
const path = require('node:path');
const { createGzip } = require('node:zlib');
const http = require('node:http');
const port = 3000;
const { createServer } = http;
// const filePath= path.resolve('big.txt');
// const readStream=fs.createReadStream(filePath, {encoding:'utf-8', highWaterMark: 16});
// readStream.on('data', (chunk)=>{
//     console.log(chunk);
// });

// ===========================================================================

// const filePath= path.resolve('source.txt');
// const readStream=fs.createReadStream(filePath,{encoding:'utf-8'});
// readStream.on('data', (chunk)=>{
//     fs.WriteStream('dest.txt', {encoding:'utf-8'}).write(chunk);
//     console.log(chunk);
// });

// ===========================================================================

// const filePath=path.resolve('data.txt');
// const readStream=fs.createReadStream(filePath,{encoding:'utf-8'});
// const gzip = createGzip();
// readStream.pipe(gzip).pipe(fs.createWriteStream('data.txt.gz'));

//============================================================================

// const filePath = path.resolve('users.json');
// const Server = createServer((req, res) => {
//     const { url, method } = req;
//     let body = '';

//     if (url === '/user' && method === 'POST') {
//         req.on('data', chunk => {
//             body += chunk.toString();
//         });

//         req.on('end', () => {
//             let newUser;
//             try {
//                 newUser = JSON.parse(body);
//             } catch(err) {
//                 res.writeHead(400, {'Content-Type':'application/json'});
//                 return res.end(JSON.stringify({ message: 'Invalid JSON' }));
//             }

//             fs.readFile(filePath, 'utf-8', (err, data) => {
//                 if (err) {
//                     res.writeHead(500, {'Content-Type':'application/json'});
//                     return res.end(JSON.stringify({ message: 'Internal Server Error' }));
//                 }

//                 let users; 
//                 if (data) {
//                     users = JSON.parse(data);
//                 }
//                 const emailExists =users.find(u => u.email === newUser.email);
//                 if (emailExists) {
//                     res.writeHead(409, {'Content-Type':'application/json'});
//                     return res.end(JSON.stringify({ message: 'User already exists' }));
//                 } else {
//                     users.push(newUser); 
//                     fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
//                         if (err) {
//                             res.writeHead(500, {'Content-Type':'application/json'});
//                             return res.end(JSON.stringify({ message: 'Internal Server Error' }));
//                         }
//                         res.writeHead(201, {'Content-Type':'application/json'});
//                         return res.end(JSON.stringify({ message: 'User added successfully' }));
//                     }); 
//                 }
//             });
//         });
//     }
// });

// Server.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });
// ===========================================================================
// const filePath = path.resolve('users.json');
// const Server = createServer((req, res) => {
//     const { url, method } = req;
//     if (method === 'PATCH' && url.startsWith('/user/')) {
//         const id = parseInt(url.split('/')[2]);
//         let body = '';
//         req.on('data', chunk => {
//             body += chunk.toString();
//         });
//         req.on('end', () => {
//             let updates;
//             try {
//                 updates = JSON.parse(body);
//             } catch (err) {
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 return res.end(JSON.stringify({ message: 'Invalid JSON' }));
//             }
//             fs.readFile(filePath, 'utf-8', (err, data) => {
//                 if (err) {
//                     res.writeHead(500, { 'Content-Type': 'application/json' });
//                     return res.end(JSON.stringify({ message: 'Internal Server Error' }));
//                 }
//                 let users = JSON.parse(data); 
//                 if (!users) {
//                     res.writeHead(404, { 'Content-Type': 'application/json' });
//                     return res.end(JSON.stringify({ message: 'not users found' }));
//                 }
//                 else {
//                     let user = users.find(u => u.id === id);
//                     if (!user) {
//                         res.writeHead(404, { 'Content-Type': 'application/json' });
//                         return res.end(JSON.stringify({ message: 'User not found' }));
//                     }   
//                     if (updates.name) user.name = updates.name;
//                     if (updates.age) user.age = updates.age;
//                     if (updates.email) user.email = updates.email;
//                 }
//                 fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
//                     if (err) {
//                         res.writeHead(500, { 'Content-Type': 'application/json' });
//                         return res.end(JSON.stringify({ message: 'Internal Server Error' }));
//                     }
//                     res.writeHead(200, { 'Content-Type': 'application/json' });
//                     return res.end(JSON.stringify({ message: 'User updated successfully' }));
//                 });
//             });
//         });
//     }
// });

// Server.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });

//==================================================================================
    // const filePath = path.resolve('users.json');
    // const Server = createServer((req, res) => {
    //     const { url, method } = req;
    //     if (method === 'DELETE', url.startsWith('/user/')) {
    //         const id = parseInt(url.split('/')[2]);
    //         let body = '';
    //         req.on('data', (chunk) => {
    //             body += chunk;
    //         });

    //         req.on('end', () => {
    //             fs.readFile(filePath, { encoding: "utf-8" }, (err, data) => {
    //                 if (err) {
    //                     res.writeHead(500, { 'Content-Type': 'application/json' });
    //                     return res.end(JSON.stringify({ message: 'Internal Server Error' }));
    //                 }
    //                 let users = JSON.parse(data);
    //                 let user = users[id];
    //                 console.log(user);
    //                 if (!user) {
    //                     res.writeHead(404, { 'Content-Type': 'application/json' });
    //                     return res.end(JSON.stringify({ message: 'User not found' }));
    //                 }
    //                 else { delete users[id-1]; }

    //                 fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
    //                     if (err) {
    //                         res.writeHead(500, { 'Content-Type': 'application/json' });
    //                         return res.end(JSON.stringify({ message: 'Internal Server Error' }));
    //                     }
    //                     res.writeHead(200, { 'Content-Type': 'application/json' });
    //                     return res.end(JSON.stringify({ message: 'User deleted successfully' }));
    //                 })
    //             })
    //         })
    //     }
    // })
    // Server.listen(port, () => {
    //     console.log(`Server is running on http://localhost:${port}`);
    // })

//============================================================================

// const filePath = path.resolve('users.json');

// const Server = createServer((req, res) => {
//     const { url, method } = req;

//     if (url.startsWith('/user/') && method === 'GET') {
//         const id = parseInt(url.split('/')[2]);

//         fs.readFile(filePath, 'utf-8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, {'Content-Type':'application/json'});
//                 return res.end(JSON.stringify({ message: 'Internal Server Error' }));
//             }

//             let users = [];
//             if (data && data.trim() !== '') {
//                 users = JSON.parse(data);
//             }

//             const user = users.find(u => u.id === id);
//             if (!user) {
//                 res.writeHead(404, {'Content-Type':'application/json'});
//                 return res.end(JSON.stringify({ message: 'User not found' }));
//             }

//             res.writeHead(200, {'Content-Type':'application/json'});
//             res.end(JSON.stringify(user));
//         });
//     }
// });

// Server.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });


//============================================================================
// const filePath = path.resolve('users.json');
// const Server = createServer((req, res) => {
//     const { url, method } = req;
//     if (method === 'GET' && url=== '/user') {
//         fs.readFile(filePath, 'utf-8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, {'Content-Type':'application/json'});
//                 return res.end(JSON.stringify({ message: 'Internal Server Error' }));
//             }

//             let users = [];
//             if (data && data.trim() !== '') {
//                 users = JSON.parse(data);
//             }
//             if (!users) {
//                 res.writeHead(404, {'Content-Type':'application/json'});
//                 return res.end(JSON.stringify({ message: 'can not find users' }));
//             }
//             res.writeHead(200, {'Content-Type':'application/json'});
//             return res.end(JSON.stringify(users));
//         });
//     }
// });

// Server.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });


// 1. What is the Node.js Event Loop?
// The Event Loop is a mechanism that allows Node.js to perform non - blocking I / O operations despite JavaScript being single - threaded.It continuously checks the Call Stack and Event Queue, executing callbacks when the stack is empty.The Event Loop has multiple phases: timers, pending callbacks, poll, check, and close callbacks, processing different types of operations in each phase.
// 2. What is Libuv and What Role Does It Play in Node.js?
// Libuv is a C library that provides the Event Loop implementation and handles asynchronous I/O operations in Node.js. It manages the thread pool, performs cross-platform async operations, and acts as a bridge between Node.js and the operating system. Libuv enables Node.js to handle file system operations, networking, and other async tasks efficiently across different platforms.
// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? 
// Node.js delegates asynchronous operations to Libuv, which uses either the OS kernel (for network operations) or a thread pool (for file I/O). When an async operation completes, its callback is placed in the Event Queue. The Event Loop monitors the Call Stack and moves callbacks from the queue to the stack for execution when the stack is empty, maintaining non-blocking behavior.
// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
// The Call Stack is where functions are executed in LIFO order. The Event Queue holds callbacks ready for execution. The Event Loop continuously monitors both: it checks if the Call Stack is empty, then moves callbacks from the Event Queue to the Call Stack for execution. This mechanism enables asynchronous, non-blocking code execution in Node.js.
// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)
// The Thread Pool is a set of worker threads managed by Libuv for CPU-intensive operations like file I/O, DNS lookups, and cryptographic operations. The default size is 4 threads. You can change it by setting the environment variable: process.env.UV_THREADPOOL_SIZE = 8 before requiring any modules. Maximum size is 1024 threads.
// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
// Blocking code executes synchronously on the main thread, freezing the Event Loop until completion (e.g., fs.readFileSync). Non-blocking code is delegated to Libuv, which executes it in the thread pool or OS kernel, allowing the Event Loop to continue processing other tasks. When completed, callbacks are queued and executed asynchronously, maintaining application responsiveness.