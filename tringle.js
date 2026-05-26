canvas = document.getElementById('myCanvas');
toolbox = canvas.getContext('2d');

//state
toolbox. fillStyle = 'blue';
toolbox.strokeStyle = 'red';
toolbox.lineWidth = 10;
//action
toolbox.fillRect(150,200,200,100);
toolbox.strokeRect(150,200,200,100);
toolbox.clearRect(245,245,10,10);