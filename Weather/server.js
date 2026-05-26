const events = require('events');
const fs = require('fs');
const getBaseHTML = require('./wither');
const { get } = require('http');
const weatherEmitter = new events.EventEmitter();

weatherEmitter.on('sunny_alert',
function() {
    let canvasDrawingScript = `
    const cx = 150, cy = 150, radius = 50;
    cass.strokeStyle = '#fbc02d';
    cass.lineWidth = 6;
    
    const rayLength = 30;
    const numRays = 12;
    
    for (let i = 0; i < numRays; i++) {
       const angle = (i / numRays) * Math.PI * 2;
       const x1 = cx + Math.cos(angle) * (radius + 10);
       const y1 = cy + Math.sin(angle) * (radius + 10);
       const x2 = cx + Math.cos(angle) * (radius + rayLength + 10);
       const y2 = cy + Math.sin(angle) * (radius + rayLength + 10);
       cass.beginPath();
       cass.moveTo(x1, y1);
       cass.lineTo(x2, y2);
       cass.stroke();
    }
    cass.beginPath();
    cass.arc(cx, cy, radius, 0, Math.PI * 2);
    cass.fillStyle = '#f57c00';
    cass.fill();
    cass.strokeStyle = '#fbc02d';
    cass.lineWidth = 3;
    cass.stroke();
    
    </script>
    </body>
    </html>`;

    let outputHTML = getBaseHTML() + canvasDrawingScript;

    fs.writeFileSync('wither.html', outputHTML);
    console.log("Success! [wither.html] has been created.");
});
weatherEmitter.emit('sunny_alert');