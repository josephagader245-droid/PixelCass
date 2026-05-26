const getDashboardLayout = function () {
    return `<!DOCTYPE html>
    <html>
    <head>
        <title>Server Monitoring ni Cass</title>
        <style> body {background-color: #222; color: #00ff00; font-family: monospace; padding: 20px; }
        </style>
    </head>
    <body>
        <h2>System Status: Online na si Joseph Cassidy Agader</h2>
        <canvas id ="dashCanvas" width="500px" height="200px" style="background-color: #111; border: 2px solid #00ff00;">
        </canvas>
        <script>
        const canvas = document.getElementById('dashCanvas');
        const cass = canvas.getContext('2d');
`;
};

module.exports = getDashboardLayout;