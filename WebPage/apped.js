const events = require('events');
const fs = require('fs');

const getDashboardLayout = require('./dasbore');
const monitorEmitter = new events.EventEmitter();
let logCount = 0;

console.log("--- Starting Live Loop ---");
const pingTimer = setInterval(function() {
    logCount++;

    fs.appendFileSync('server_pings.txt', "Ping timestamp update recorded!\n");
    console.log("Ping saved to the text file. Total: " + logCount);
    if (logCount === 3) {
        clearInterval(pingTimer);
    monitorEmitter.emit('generate_report');
    }
}, 2000);

monitorEmitter.on('generate_report', function() {
    console.log("\n--- Processing Files ---");
    const fileContents = fs.readFileSync('server_pings.txt', 'utf8');
    console.log("Successfully read from server_pings.txt:\n" + fileContents);

    let browserCanvasScript = `
    cass.fillStyle = '#00ff00';
    cass.fillRect(40, 50, 100, 100);
    
    cass.beginPath();
    cass.moveTo(100, 100);
    cass.lineTo(450, 100);
    cass.lineWidth = 6;
    cass.strokeStyle = '#00aa00';
    cass.stroke();
    </script>
</body>
</html>`;

let totalPayLoad = getDashboardLayout() + browserCanvasScript;
fs.writeFileSync('dasbore.html', totalPayLoad);
console.log("Success! [dasbore.html] has been updated on the filesystem.");
});