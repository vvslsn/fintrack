(function () {
    "use strict";

    const loggedIn =
        sessionStorage.getItem("loggedIn");

    if (loggedIn !== "true") {

        window.location.replace("index.html");

    }

})();