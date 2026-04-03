$(document).ready(function() {
    let colors = ['#fab1a0', '#ff7675', '#fdcb6e', '#55efc4', '#0984e3', '#6c5ce7'];
    let interval = null;

    function renderQueue() {
        $('#row-1, #row-2, #row-3').empty();

        
        $('#row-1').append(`<div class="box" style="background-color: ${colors[0]}"></div>`);

       
        for (let i = 1; i < 5; i++) {
            $('#row-2').append(`<div class="box" style="background-color: ${colors[i]}"></div>`);
        }

        
        $('#row-3').append(`<div class="box" style="background-color: ${colors[5]}"></div>`);
    }

    function move() {
        let last = colors.pop();
        colors.unshift(last);
        renderQueue();
    }

    $('#btnStart').click(function() {
        if (!interval) {
            interval = setInterval(move, 800);
        }
    });

    $('#btnStop').click(function() {
        clearInterval(interval);
        interval = null;
    });

    renderQueue();
});