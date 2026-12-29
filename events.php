<?php
if(is_file('config.php')) {
    require_once('config.php');
    $cacheDefeat = md5(md5_file('config.php') .  md5_file('fobber.css') . md5_file('fobber.js'));
} else {
    echo '<h1>Error</h1><code>config.php</code> file not found :(';
    exit();
}
?>
<html>
    <head>
        <title>Recent Fobs</title>
        <!--<meta http-equiv="refresh" content="3">-->
    </head>

    <body>

        <div id="events">
            <h1>Upcoming events</h1>
            
            <div id="content3">
                <div class="inner" id="eventsInner"></div>
            </div>

        </div>

        <script type="text/javascript" src="fobber.js?cacheBust=<?= $cacheDefeat; ?>"></script>
        <link rel="stylesheet"  href="fobber.css?cacheBust=<?= $cacheDefeat; ?>" />
        
        <script type="text/javascript">
            // keep refresh count
            let refreshCount = 1;
            getRecentEvents(<?= $eventChars ?>);
            window.setInterval(function(){
                getRecentEvents(<?= $eventChars ?>);
            }, 1000000);

        </script>

    </body>
</html>
