const http = require('http');
const { spawn } = require('child_process');

const server = http.createServer((req, res) => {
  // Enable CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    // Respond to preflight requests
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/execute-command') {
    let data = '';

    req.on('data', chunk => {
      data += chunk;
    });

    req.on('end', () => {
      try {
        const requestBody = JSON.parse(data);
        const command = requestBody.command;

        if (!command) {
          return sendResponse(res, 400, { error: 'Command is missing in the request body.' });
        }

        executeCommand(command, [], (output, error, needInput = false) => {
          sendResponse(res, 200, { output, error, needInput });
        });
      } catch (parseError) {
        sendResponse(res, 400, { error: 'Invalid JSON in the request body.' });
      }
    });
  } else if (req.method === 'POST' && req.url === '/execute-command-with-input') {
    let data = '';

    req.on('data', chunk => {
      data += chunk;
    });

    req.on('end', () => {
      try {
        const requestBody = JSON.parse(data);
        const command = requestBody.command;
        const input = requestBody.input || '';

        if (!command) {
          return sendResponse(res, 400, { error: 'Command is missing in the request body.' });
        }

        executeCommand(command, input.split('\n'), (output, error) => {
          sendResponse(res, 200, { output, error });
        });
      } catch (parseError) {
        sendResponse(res, 400, { error: 'Invalid JSON in the request body.' });
      }
    });
  } else {
    sendResponse(res, 404, { error: 'Not Found' });
  }
});

const executeCommand = (command, inputArray, callback) => {
  const childProcess = spawn(command, { shell: true });

  inputArray.forEach(input => {
    console.log(input);
    childProcess.stdin.write(input + '\n');
  });

  childProcess.stdin.on('pipe', function (params) {
    // console.log(params);
  })
  childProcess.stdin.end();
  childProcess.stdin.on('finish', function (params) {
    // console.log(params);
    // callback(output, error, false);
  })

  let output = '';
  let error = '';

  childProcess.stdin.on('data', data => {
    output += data.toString();
    console.log(output);
  });

  childProcess.stderr.on('data', data => {
    error += data.toString();
  });

  childProcess.on('close', code => {
    callback(output, error);
  });
};

const sendResponse = (res, statusCode, data) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
};

const port = 3000;
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
