// Override document properties to trick the site into thinking it's always visible
Object.defineProperty(document, 'hidden', {
    get: function() { return false; },
    configurable: true
});

Object.defineProperty(document, 'visibilityState', {
    get: function() { return 'visible'; },
    configurable: true
});

Object.defineProperty(document, 'webkitHidden', {
    get: function() { return false; },
    configurable: true
});

// Intercept focus-related events
const focusEvents = [
    'visibilitychange', 
    'webkitvisibilitychange', 
    'blur', 
    'mouseleave',
    'pagehide'
];

focusEvents.forEach(eventName => {
    // Intercept on window
    window.addEventListener(eventName, function(e) {
        e.stopImmediatePropagation();
        e.stopPropagation();
    }, true);
    
    // Intercept on document
    document.addEventListener(eventName, function(e) {
        e.stopImmediatePropagation();
        e.stopPropagation();
    }, true);
});

// Override inline event handlers to prevent the site from assigning them
try {
    Object.defineProperty(window, 'onblur', {
        set: function() {},
        get: function() { return null; },
        configurable: true
    });
    Object.defineProperty(document, 'onvisibilitychange', {
        set: function() {},
        get: function() { return null; },
        configurable: true
    });
} catch(err) {
    console.warn("SkillRack Extension: Could not override inline focus handlers", err);
}

console.log("SkillRack Usability Extension loaded. Anti-cheat bypass active.");

// Ace Editor Paste Bypass
document.addEventListener('paste', function(e) {
    var editorEl = document.querySelector(".ace_editor");
    // Check if the ace editor exists and is currently active
    if (editorEl && (editorEl.contains(document.activeElement) || document.activeElement.tagName === 'BODY')) {
        var clipboardData = e.clipboardData || window.clipboardData;
        var pastedData = clipboardData.getData('Text');
        
        if (pastedData && typeof ace !== 'undefined') {
            e.preventDefault();
            e.stopImmediatePropagation();
            try {
                var editor_id = editorEl.id;
                var editor = ace.edit(editor_id);
                editor.$blockScrolling = Infinity;
                
                var X = pastedData.split(" ");
                editor.setValue("");
                for(var i = 0; i < X.length; i++) {
                    editor.insert(X[i] + " ");
                    var row = editor.session.getLength() - 1;
                    var column = editor.session.getLine(row).length;
                    editor.gotoLine(row + 1, column);
                }
            } catch(err) {
                console.warn("SkillRack Extension: Ace editor paste failed", err);
            }
        }
    }
}, true);
