/* Shared popup wording based on the current DataNodes wording saved in the admin editor. */
(function () {
  'use strict';
  const sharedCopy = Object.freeze({
  "intro": "This download opens a file hosting site. Finish the video tutorial first, then confirm the download details before proceeding.",
  "title": "Before you download.",
  "kicker": "THIRD-PARTY HOST CHECK",
  "ackBody": "I watched the video tutorial. I will close any unrelated ads and pop-ups, select only the intended archive, check its filename and size, and keep my browser and antivirus protections enabled.",
  "topline": "GAME ZENO / DOWNLOAD WINDOW",
  "footnote": "Game Zeno does not control third-party advertising or independently verify files hosted elsewhere.",
  "gameLabel": "GAME LISTING",
  "reminder1": "Ignore unrelated ads, fake download buttons and extra tabs.",
  "reminder2": "Do not install software or browser extensions, or run commands offered by ads.",
  "reminder3": "Keep browser and antivirus protections enabled. Never disable them to download.",
  "closeLabel": "Close download safety dialog",
  "ublockBody": "See the uBlock Origin walkthrough in the FAQs. It's recommended, but you don't have to install an ad blocker to continue.",
  "ublockHref": "/guide.html#ublock-origin",
  "videoError": "The walkthrough could not be played inside Game Zeno. Check your browser’s YouTube playback settings and try again. The download will stay locked until the video completes here.",
  "videoReady": "Press play and watch the video tutorial to the end. The checkbox unlocks after playback finishes.",
  "cancelLabel": "Cancel",
  "missingSize": "NOT RECORDED",
  "ublockTitle": "Want fewer ads and pop-ups?",
  "warningBody": "On the host page, confirm the complete archive filename matches this game and the file size matches the value shown here. If the size is missing or anything conflicts, stop rather than guess. A matching name and size do not prove a file is safe.",
  "proceedLabel": "CONTINUE TO DOWNLOAD ↗",
  "ublockKicker": "OPTIONAL",
  "videoHeading": "01 / VIDEO GUIDE",
  "videoLoading": "Loading the host walkthrough…",
  "videoPlaying": "Keep watching until the video finishes to unlock the checkbox below.",
  "fileSizeLabel": "EXPECTED FILE SIZE",
  "ublockEnabled": true,
  "videoComplete": "Video completed. Tick the checkbox below below, then click Continue to Download.",
  "ackLockedTitle": "Finish the video tutorial first to unlock the checkbox.",
  "warningHeading": "CHECK THE FULL FILENAME AND SIZE",
  "ublockLinkLabel": "OPEN THE uBLOCK GUIDE ↗",
  "ackCompleteTitle": "Video guide completed — confirm before continuing.",
  "missingVideoAlert": "This download has no safety walkthrough configured yet. Please contact the Game Zeno administrator.",
  "videoPlayerAriaLabel": "Host download walkthrough video",
  "unsupportedBrowserAlert": "This browser cannot show the required download safety check. Please update your browser before continuing."
});
  window.GAMEZENO_DOWNLOAD_COPY_TEXT_DEFAULTS = sharedCopy;
  window.GAMEZENO_DOWNLOAD_COPY_DEFAULTS = Object.freeze({
    datanodes: Object.freeze({
      ...sharedCopy,
      providerName: "DATANODES",
      hostDisplayName: "DATANODES.TO",
      hostDomain: "datanodes.to",
      tutorialVideoId: "fzGQw2F2nf4"
    }),
    filekeeper: Object.freeze({
      ...sharedCopy,
      providerName: "FILEKEEPER",
      hostDisplayName: "FILEKEEPER.NET",
      hostDomain: "filekeeper.net",
      tutorialVideoId: "Xb4l2YNBJF8"
    })
  });
})();
