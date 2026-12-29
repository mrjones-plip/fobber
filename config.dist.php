<?php

// where you want to save the file
$file = 'fobbers.txt';

// where to cache json
$membersAndEventsCacheFile = 'members_and_events.json';

$remoteMembershipAndEventsUrl = 'https://shopid.synshop.net/api/public_stats';

// valid fields you accept
$requiredVars = array('name', 'handle', 'color');

// optionally include a path to logo
$logo = null;

// number of recent events to show
$eventCount = 20;
$eventChars = 150;


// function you want to use to protect against command line injection and XSS
$cleanseFunction = 'cleanse';
