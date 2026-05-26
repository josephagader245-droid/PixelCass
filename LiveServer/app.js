const events = require('events');
const fs = require('fs');
const getTemplate = require('./htmlhelper');

const cassEmitter = new events.EventEmitter();

cassEmitter.on('create_page', function(){
    let canvasScript = `
        const s = 11;
    
        function draw(x, y, w, h, color) {
        cass.fillStyle = color;
        cass.fillRect(x * s, y * s, w * s, h * s);
}
    
        const ox = 1;
        const oy = 0.5;
    
        draw(1+ox, 0+oy, 2, 1, '#ff7090');
        draw(4+ox, 0+oy, 2, 1, '#ff7090');
        draw(0+ox, 1+oy, 3, 1, '#e8193c');
        draw(3+ox, 1+oy, 4, 1, '#e8193c');
        draw(0+ox, 2+oy, 7, 1, '#e8193c');
        draw(0+ox, 3+oy, 7, 1, '#e8193c');
        draw(0+ox, 4+oy, 7, 1, '#e8193c');
        draw(1+ox, 5+oy, 5, 1, '#e8193c');
        draw(2+ox, 6+oy, 3, 1, '#e8193c');
        draw(3+ox, 7+oy, 1, 1, '#e8193c');
    </script>
    </body>
    </html>`;

    let totalHtml = getTemplate() + canvasScript;
    fs.writeFileSync('index.html', totalHtml);
    console.log("Success! [index.html] has been created.");
});
cassEmitter.emit('create_page');