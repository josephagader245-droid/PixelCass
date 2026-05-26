const getTemplate = function() {
    return `<!DOCTYPE html>
    <html>
    <head>
    <title>Cass Pixel Art</title>
    </head>
    <body>
    <canvas id="pixelHart" width="100" height="100"
    style="border:1px solid #000;">
    </canvas>
<script>
const canvas1 = document.getElementById('pixelHart');
const cass = canvas1.getContext('2d')
`;
};
module.exports = getTemplate;