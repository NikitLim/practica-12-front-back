let clikerbutton = document.querySelector('#cliker');
let clickertext = document.querySelector('#clickertext');
let count = 0;
clikerbutton.addEventListener('click', function() {
    count++;
    clickertext.textContent = count;
});

let nameinput = document.querySelector('#nameinput');
let namebutton = document.querySelector('#namebtn');
let outname = document.querySelector('#outname');

namebutton.addEventListener('click', function() {
    outname.textContent = 'Привет, ' + nameinput.value + '!';
});

let body = document.querySelector('body');
let themebutton = document.querySelector('#themebtn');
themebutton.addEventListener('click', function() {
    if(body.style.backgroundColor === 'white' || body.style.backgroundColor === '') {
        body.style.backgroundColor = 'black';
        body.style.color = 'white';
    } else {
        body.style.backgroundColor = 'white';
        body.style.color = 'black';
    }
});

let nodeinput = document.querySelector('#nodeinput');
let nodebtn = document.querySelector('#nodebtn');
let nodeul = document.querySelector('#nodeul');
nodebtn.addEventListener('click', function() {
    let li = document.createElement('li');
    li.textContent = nodeinput.value;
    nodeul.appendChild(li);
});

let addbtn = document.querySelector('#addbtn');
let removebtn = document.querySelector('#removebtn');
let square = document.querySelector('.square');
addbtn.addEventListener('click', function() {
    let squarewidth = parseInt(getComputedStyle(square).width);
    let squareheight = parseInt(getComputedStyle(square).height);
    square.style.width = squarewidth + 10 + 'px';
    square.style.height = squareheight + 10 + 'px';
});

removebtn.addEventListener('click', function() {
    let squarewidth = parseInt(getComputedStyle(square).width);
    let squareheight = parseInt(getComputedStyle(square).height);
    square.style.width = squarewidth - 10 + 'px';
    square.style.height = squareheight - 10 + 'px';
});