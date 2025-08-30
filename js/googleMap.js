$(window).load(function () {
  var mapUrl =
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54450.63806300257!2d74.23576212392743!3d31.464650317726157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919015f82b0b86f%3A0x2fcaf9fdeb3d02e6!2sJohar%20Town%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1756552071242!5m2!1sen!2s",
    onLoadWebSite = false,
    googleMapHolder = $(".google_map"),
    backgroundColor = googleMapHolder.css("backgroundColor"),
    mapWidth = googleMapHolder.css("width"),
    mapHeight = googleMapHolder.css("height"),
    borderTopLeftRadius = googleMapHolder.css("borderTopLeftRadius"),
    borderTopRightRadius = googleMapHolder.css("borderTopLeftRadius"),
    borderBottomLeftRadius = googleMapHolder.css("borderTopLeftRadius"),
    borderBottomRightRadius = googleMapHolder.css("borderTopLeftRadius"),
    addMap = false,
    idPage,
    intervalCall;

  if (backgroundColor == "rgba(0, 0, 0, 0)") {
    backgroundColor = "#ffffff";
  }
  verificationPageHandler();
  if (onLoadWebSite == false) {
    $(window).bind("hashchange", verificationPageHandler);
  }
  function verificationPageHandler() {
    if (onLoadWebSite == false) {
      idPage =
        "#" + window.location.hash.substring(3, window.location.hash.length);
      if (idPage != "#") {
        if (googleMapHolder.parents(idPage).length != 0) {
          addGoogleMapHandler();
        }
      }
    } else {
      addGoogleMapHandler();
    }
  }
  function addGoogleMapHandler() {
    if (!addMap) {
      addMap = true;
      $(window).unbind("hashchange", verificationPageHandler);
      googleMapHolder.css({ overflow: "hidden" });
      googleMapHolder.append(
        "<div id='loaderPart' style='position:absolute; z-index:1; width:" +
          mapWidth +
          "; height:" +
          mapHeight +
          "; background:" +
          backgroundColor +
          " url(images/googleMapLoader.gif) no-repeat 50%; border-top-left-radius:" +
          borderTopLeftRadius +
          "; border-top-right-radius:" +
          borderTopRightRadius +
          "; border-bottom-right-radius:" +
          borderBottomLeftRadius +
          "; border-bottom-left-radius:" +
          borderBottomRightRadius +
          ";'></div>"
      );
      intervalCall = setInterval(addIframe, 200);
    }
    function addIframe() {
      console.log("idPage: ", idPage);

      if ($(idPage).css("display") != "none") {
        clearInterval(intervalCall);
        googleMapHolder.append(
          "<iframe width='" +
            mapWidth +
            "' height='" +
            mapHeight +
            "' frameborder='0' src='" +
            mapUrl +
            "' style='position:absolute; z-index:0; border-top-left-radius:" +
            borderTopLeftRadius +
            "; border-top-right-radius:" +
            borderTopRightRadius +
            "; border-bottom-right-radius:" +
            borderBottomLeftRadius +
            "; border-bottom-left-radius:" +
            borderBottomRightRadius +
            ";'></iframe>"
        );
        googleMapHolder.find("iframe").load(googleMapLoadCompleteHandler);
      }
    }
  }
  function googleMapLoadCompleteHandler() {
    var loaderPart = googleMapHolder.find("#loaderPart");
    loaderPart.delay(100).fadeOut(500, function () {
      loaderPart.css({ display: "none" });
    });
  }
});
