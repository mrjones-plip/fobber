<?php

if(is_file('config.php') && is_file('helpers.php')) {
    require_once('helpers.php');
    require_once('config.php');
    $cacheDefeat = md5(md5_file('config.php') .  md5_file('fobber.css') . md5_file('fobber.js'));
} else {
    echo '<h1>Error</h1><code>config.php</code> or <code>helpers.php</code> files not found :(';
    exit();
}
if(is_file('newCleanse.php')) {
    require_once('newCleanse.php');
}

if ($logo !== null){
    $logoHtml = '<img class="inner" id="thelogo" src="' . $logo . '?cacheBust="'. $cacheDefeat.'">';
} else {
    $logoHtml = '';
}

// handle POSTs of events
if (isset($_POST) && sizeof($_POST)>0){
    $savedObj = saveFob($_POST, $requiredVars, $cleanseFunction, $file);
    print $savedObj->status;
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

        <div id="fobs" id="members">
            <h1>Recent Fobs</h1>
            <div id="content">
                <div class="inner" id="recentFobs"></div>
            </div>

            <h1 id="membersTitle">Members</h1>
            <div id="content2">
                <div class="inner" id="membersInner"></div>
            </div>
        </div>
        <?php echo $logoHtml ?>

        <script type="text/javascript" src="fobber.js?cacheBust=<?= $cacheDefeat; ?>"></script>
        <link rel="stylesheet"  href="fobber.css?cacheBust=<?=  $cacheDefeat; ?>" />
        
        <script type="text/javascript">
            // keep refresh count
            let refreshCount = 1;

            // init page with initial call to getRecentFobs(), then call every 1sec with setInterval()
            cacheMembershipJson();
            getRecentFobs();
            getRecentEvents();
            getRecentMembers();

            window.setInterval(function(){
                getRecentFobs();
            }, 1000);

            window.setInterval(function(){
                getRecentMembers();
                getRecentEvents();
                cacheMembershipJson();
            }, 1000000);

        </script>

    </body>
</html>
