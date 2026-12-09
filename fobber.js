/**
 * Do AJAX call and then make callback to displayFobEvents() with results
 */
function getRecentFobs() {

    // huge thanks to https://howtocreateapps.com/fetch-and-display-json-html-javascript/ !!
    fetch('ajax.php')
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            displayFobEvents(data);
        })
        .catch(function (err) {
            // Ahh!  Error! Print it to the page so admins know
            let mainContainer = document.getElementById("recentFobs");
            mainContainer.innerHTML = '';
            let div = document.createElement("div");
            div.innerHTML = 'Error: ' + err;
            mainContainer.prepend(div);
            console.log('error: ' + err);
        });

}
/**
 * Do AJAX call and then make callback to displayFobEvents() with results
 */
function getRecentMembers() {

    // huge thanks to https://howtocreateapps.com/fetch-and-display-json-html-javascript/ !!
    fetch('ajax.php?membership_and_events=1')
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            displayMembers(data);
        })
        .catch(function (err) {
            // Ahh!  Error! Print it to the page so admins know
            let mainContainer = document.getElementById("membersInner");
            mainContainer.innerHTML = '';
            let div = document.createElement("div");
            div.innerHTML = 'Error: ' + err;
            mainContainer.prepend(div);
            console.log('error: ' + err);
        });

}
function getRecentEvents() {

    // huge thanks to https://howtocreateapps.com/fetch-and-display-json-html-javascript/ !!
    fetch('ajax.php?membership_and_events=1')
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            displayEvents(data);
        })
        .catch(function (err) {
            // Ahh!  Error! Print it to the page so admins know
            let mainContainer = document.getElementById("eventsInner");
            mainContainer.innerHTML = '';
            let div = document.createElement("div");
            div.innerHTML = 'Error: ' + err;
            mainContainer.prepend(div);
            console.log('error: ' + err);
        });

}

function cacheMembershipJson(){
    fetch('ajax.php?repopulate_cache=1').then(r => console.log("membership cached"));
}

/**
 * given a previous time, return a relative human time from now
 * thanks to https://stackoverflow.com/a/6109105
 * @param int previous in epoch seconds - NOT epoch ms!!
 * @returns {string}
 * {"total_door_access":161,"total_free":3,
 * "total_membership":158,"total_need_onboarding":0,"total_not_vetted":36,"total_paused":64,"total_vetted":58}
 */

function displayMembers(data){
    // erase prior fobs
    let mainContainer = document.getElementById("membersInner");
    mainContainer.innerHTML = '';

    // update DOM with new fob events
    let div = document.createElement("div");
    if (data.total_active_members) {

        div.innerHTML = "Vetted: " + data.total_vetted + "";
        mainContainer.prepend(div);

        div = document.createElement("div");
        div.innerHTML = "Regular: " + data.total_not_vetted + "";
        mainContainer.prepend(div);

        div = document.createElement("div");
        div.innerHTML = "Total: " + (data.total_vetted + data.total_not_vetted) + "";
        mainContainer.prepend(div);

    } else {
        div.innerHTML = 'Error: ' + JSON.stringify(data);
        mainContainer.prepend(div);
    }
}
/**
 * given a previous time, return a relative human time from now
 * thanks to https://stackoverflow.com/a/6109105
 * @param int previous in epoch seconds - NOT epoch ms!!
 * @returns {string}
 * {"total_door_access":161,"total_free":3,
 * "total_membership":158,"total_need_onboarding":0,"total_not_vetted":36,"total_paused":64,"total_vetted":58}
 */

function displayEvents(data){
    // erase prior fobs
    const mainContainer = document.getElementById("eventsInner");
    mainContainer.innerHTML = '';

    // update DOM with new fob events
    let div;
    if (data.discord_events) {


        const events = data.discord_events;
        events.sort((b, a) => a.start_time.localeCompare(b.start_time));
        const objectCount = Object.keys(events).length;
        for (let i = 0; i < objectCount; i++) {
            // create a new div, populate it, add it to the DOM
            const div = document.createElement("div");
            
            // time is hard, k?
            const date = new Date(events[i].start_time);
            let tmpTime = date.toLocaleString('en-US', { timeZone: 'America/Tijuana' }).split(" ")
            tmpTime = tmpTime[1].split(":")[0] + ":" + tmpTime[1].split(":")[1] + " " + tmpTime[2];
            const tmpDate = date.toDateString().split(" ");
            const eventDate =  tmpDate[0] + " " + tmpDate[1] + " " + tmpDate[2] + ", " + tmpTime;
            
            const title = "<h3 class='eventname'>" + 
                    events[i].name + 
                    "</h3><span class='eventtime'>" + 
                    eventDate + 
                    ": </span>";
            div.innerHTML = title + events[i].description;
            mainContainer.prepend(div);
            
        }
        refreshCount++;

    } else {
        let div = document.createElement("div");
        div.innerHTML = 'Error: ' + JSON.stringify(data);
        mainContainer.prepend(div);
    }
}

/**
 * given a previous time, return a relative human time from now
 * thanks to https://stackoverflow.com/a/6109105
 * @param int previous in epoch seconds - NOT epoch ms!!
 * @returns {string}
 */
function displayFobEvents(data){
    // erase prior fobs
    let mainContainer = document.getElementById("recentFobs");
    mainContainer.innerHTML = '';

    // update DOM with new fob events
    if (data.status === 'good') {
        let objectCount = Object.keys(data.results).length;
        for (let i = 0; i < objectCount; i++) {

            // create a new div, populate with handle and time, add it to the DOM
            let div = document.createElement("div");
            div.innerHTML = "<span class='fobname'>" + 
                    data.results[i].handle + 
                    "</span><span class='fobtime'>" + 
                    timeDifference(data.results[i].time) + 
                    "</span>";
            mainContainer.prepend(div);

            // highlight first item with a textShadow
            if(i === (objectCount -1)){
                // get local color let for legibility
                const color = data.results[i].color;

                //  if they have two colors, alternate between them by splitting the sting by comma
                if (color.includes(',')){

                    // if refresh count is odd, take first color, else, second
                    if (parseInt(refreshCount) % 2 === 1){
                        color = color.split(",")[0];
                    } else {
                        color = color.split(",")[1];
                    }
                }

                // set drop shadow CSS
                div.style.textShadow = '0em 0em 0.2em ' + color + ',   0em 0em 0.2em ' + color + ',  0em 0em 0.2em ' + color;
            }
        }
        refreshCount++;
    } else {
        const div = document.createElement("div");
        div.innerHTML = 'Error: ' + data.status;
        mainContainer.prepend(div);
    }
}

/**
 * given a previous time, return a relative human time from now
 * thanks to https://stackoverflow.com/a/6109105
 * @param int previous in epoch seconds - NOT epoch ms!!
 * @returns {string}
 */
function timeDifference(previous) {

    current = new Date().getTime();

    // previous is passed as epoch to the sec, not ms.  make it ms like getTime() result
    previous = previous*1000;

    const msPerMinute = 60 * 1000;
    const msPerHour = msPerMinute * 60;
    const msPerDay = msPerHour * 24;
    const msPerMonth = msPerDay * 30;
    const msPerYear = msPerDay * 365;

    let elapsed = current - previous;

    if (elapsed < msPerMinute) {
        return Math.round(elapsed/1000) + ' seconds ago';
    }
    else if (elapsed < msPerHour) {
        return Math.round(elapsed/msPerMinute) + ' minutes ago';
    }
    else if (elapsed < msPerDay ) {
        return Math.round(elapsed/msPerHour ) + ' hours ago';
    }
    else if (elapsed < msPerMonth) {
        return ' ' + Math.round(elapsed/msPerDay) + ' days ago';
    }
    else if (elapsed < msPerYear) {
        return ' ' + Math.round(elapsed/msPerMonth) + ' months ago';
    }
    else {
        return 'hella years ago';
    }
}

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
