var ua = navigator.userAgent || navigator.vendor || window.opera;
function isFacebookApp() {
    return (ua.indexOf("FBAN") > -1) || (ua.indexOf("FBAV") > -1);
}

if (isFacebookApp()) {
    if (!window.location.href.match('redirect_fb')) {
        window.location.href = 'https://cavatar.io';
    }
}