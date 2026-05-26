const fs = require('fs');
const { Server } = require('ssh2');
const WebSocket = require('ws');


const server = new Server({hostKeys:[]},(client) => {
  console.log('Client connected!');

  client.on('ready', () => {
    console.log('Client authenticated and ready');

    client.on('session', (accept, reject) => {
      const session = accept();

      session.on('pty', (accept, reject, info) => {
        // Accept the pty request
        accept();
      });

      session.on('shell', (accept, reject) => {
        const stream = accept();

        // WebSocket server setup
        const wss = new WebSocket.Server({ noServer: true });
        wss.on('connection', (ws) => {
          console.log('WebSocket connection established.');

          // Forward messages from WebSocket to SSH stream
          ws.on('message', (message) => {
            stream.write(message);
          });

          // Forward data from SSH stream to WebSocket
          stream.on('data', (data) => {
            ws.send(data.toString());
          });

          // Handle WebSocket closure
          ws.on('close', () => {
            console.log('WebSocket connection closed.');
            stream.end();
            client.end();
          });
        });

        // Upgrade connection to WebSocket
        client.forwardOut(
          '127.0.0.1',
          12345, // Port number for WebSocket server
          '127.0.0.1',
          0,
          (err, stream) => {
            if (err) throw err;

            const wsServer = stream.pipe(wss);

            // Handle stream closure
            stream.on('end', () => {
              console.log('SSH stream ended.');
              client.end();
            });

            // Handle WebSocket server closure
            wsServer.on('close', () => {
              console.log('WebSocket server closed.');
              stream.end();
              client.end();
            });
          }
        );
      });
    });
  });

  client.on('end', () => {
    console.log('Client disconnected');
  });
});

const port = 2222;
server.listen(port, '0.0.0.0', () => {
  console.log(`SSH server listening on port ${port}`);
});
