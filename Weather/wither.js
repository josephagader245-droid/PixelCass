const getBaseHTML = function () {
    return `<!DOCTYPE html>
    <html>
    <head>
        <title>Ulat Panahon mula kay Cass</title>
    </head>
    <body>
        <h1>Ulat Panahon ni Joseph Cassidy Agader</h1>
        <canvas id="weatherCanvas" width="300" height="300" style="background-color: #e0f7fa; border: 2px solid #00acc1;">
        </canvas>
        <script>
        const canvas = document.getElementById('weatherCanvas');
        const cass = canvas.getContext('2d');
`;
};

module.exports = getBaseHTML;