<?php
if(is_file('config.php') && is_file('helpers.php')) {
    require_once('helpers.php');
    require_once('config.php');
} else {
    $err = new stdClass();
    $err->status = 'config.php</code> or <code>helpers.php</code> files not found';
    print json_encode($err);
    exit();
}

if($_GET && isset($_GET['membership_and_events'])){
    print readData($membersAndEventsCacheFile);
} elseif($_GET && isset($_GET['repopulate_cache'])){
    $json = retrieveDataFromRemote($remoteMembershipAndEventsUrl);
    $result = cacheData($membersAndEventsCacheFile, $json);
    print "wrote $result bytes to $membersAndEventsCacheFile with json $json";
} else {
    $recentFobsObj = getFob($file, $eventCount);
    print json_encode($recentFobsObj);
}