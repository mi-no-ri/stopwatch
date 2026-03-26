$(document).ready(function () {
    let startTime;
    let currentTime;
    let elapsedTime = 0;
    let timer;
    let holdTime = 0;

    $("#stop-button").prop("disabled", true);
    $("#reset-button").prop("disabled", true);

    $("#start-button").click(function () {
        startTime = Date.now();

        function nowTime() {
            currentTime = Date.now();
            elapsedTime = currentTime - startTime + holdTime;

            let hours = Math.floor(elapsedTime / 1000 / 60 / 60);
            let minutes = Math.floor((elapsedTime / 1000 / 60) % 60);
            let seconds = Math.floor((elapsedTime / 1000) % 60);
            let milliseconds = Math.floor((elapsedTime % 1000) / 100);

            $("#stopwatch").text(hours + ":" + minutes + ":" + seconds + ":" + milliseconds);
        }

        timer = setInterval(nowTime, 100);

        $("#start-button").prop("disabled", true);
        $("#stop-button").prop("disabled", false);
        $("#reset-button").prop("disabled", false);
    });

    $("#stop-button").click(function () {
        clearInterval(timer);

        $("#start-button").prop("disabled", false);
        $("#stop-button").prop("disabled", true);

        holdTime = elapsedTime;
    });

    $("#reset-button").click(function () {
        clearInterval(timer);

        $("#stopwatch").text("0:0:0:0");
        $("#start-button").prop("disabled", false);
        $("#stop-button").prop("disabled", true);
        $("#reset-button").prop("disabled", true);

        elapsedTime = 0;
        holdTime = 0;
    });
});