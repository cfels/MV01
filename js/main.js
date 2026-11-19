//=============================================================================
// main.js
//=============================================================================

PluginManager.setup($plugins);

window.onload = function() {
    if (location.protocol === 'file:' && !Utils.isNwjs()) {
        var message = document.createElement('p');
        message.textContent = 'Open rouka_idk.exe to play. Browsers block this game\'s data, images and audio when index.html is opened directly.';
        message.style.cssText = 'color: white; font: 18px sans-serif; text-align: center; margin: 3em;';
        document.body.appendChild(message);
        return;
    }
    Graphics._defaultStretchMode = function() {
        return true;
    };
    function resumeAudio() {
        if (WebAudio._context && WebAudio._context.state === 'suspended') {
            WebAudio._context.resume();
        }
    }
    document.addEventListener('pointerdown', resumeAudio);
    document.addEventListener('keydown', resumeAudio);
    SceneManager.run(Scene_Boot);
};
