$(function(){
    let currentTurn = 'blue';
    const resultTexts = ['', '도', '개', '걸', '윷', '모'];
    let turnChangeTimer = null;

    function updateTurnMessage(){
        const teamName = (currentTurn === 'blue') ? '청팀':'홍팀';
        const color = (currentTurn === 'blue') ? '#039':'#900';
        $('.controls>.info').html(teamName+'던질 차례입니다.').css({
            'background':(currentTurn === 'blue') ? '#e4ecff':'#e6c4c4',
            'color':color
        });
    };
    updateTurnMessage();
    function changeTurn(){
        currentTurn = (currentTurn === 'blue') ? 'red':'blue';
        updateTurnMessage();
    };
    function showResult(num, extraTurn){
        const teamName = (currentTurn === 'blue') ? '청팀':'홍팀';
        const color = (currentTurn === 'blue') ? '#039':'#900';
        const resultText = resultTexts[num];
        let message = teamName + ' - ' + resultText;
        if(extraTurn){
            message = '(한번 더!)';
        }
        $('.controls>.info').html(message).css({
            'background':(currentTurn === 'blue') ? '#e4ecff':'#e6c4c4',
            'color':color
        });
    };
    function scheduleNextTurn(extraTurn){
        if(turnChangeTimer){
            clearTimeout(turnChangeTimer);
        }
        if(extraTurn){
            turnChangeTimer = setTimeout(updateTurnMessage, 3000);
        }else{
            turnChangeTimer = setTimeout(changeTurn, 3000);
        }
    };
    $('.players').find('span').draggable({stack:'span'});
    $('.players span').droppable({
        tolerance:'intersect',
        drop: function(event, ui){
            let droppedPiece = ui.draggable;
            let targetPiece = $(this);
            let droppedTeam = droppedPiece.parent().hasClass('blue') ? 'blue':'red';
            let targetTeam = targetPiece.parent().hasClass('blue') ? 'blue':'red';
            if(droppedTeam !== targetTeam){
                targetPiece.css({
                    left:'0px',
                    top:'0px'
                });
                if(turnChangeTimer){
                    clearTimeout(turnChangeTimer);
                }
                alert(droppedTeam+'팀이'+targetTeam+'팀 말을 잡았습니다.');
                currentTurn = droppedTeam;
                turnChangeTimer = setTimeout(updateTurnMessage, 2000);
            }
        }
    });
    function randomimg(){
        let num = Math.floor(Math.random()*5) + 1;
        let imgsrc = `./img/roll${num}.svg`;
        $('.randombox').find('img').attr('src', imgsrc);
        $('.randombox').css('display', 'flex');
        // setTimeout(()=>{$('.randombox').hide()}, 2000);
        $('.randombox').delay(2000).fadeOut(150);
        const extraTurn = (num === 4 || num === 5);
        setTimeout(function(){
            showResult(num, extraTurn);
            scheduleNextTurn(extraTurn);
        }, 2000);
    };
    $('.btn').on('click', function(){
        $('.randombox').hide();
        setTimeout(randomimg, 1000);
    });
    $('.resetbtn').on('click', function(){
        window.location.reload();
    });
});