document.addEventListener('DOMContentLoaded', () => {
    // Initialize CodeMirror editors for code input and debug input
    window.codeEditor = CodeMirror.fromTextArea(document.getElementById('codeInput'), {
        mode: 'javascript',
        theme: 'material',
        lineNumbers: true,
        tabSize: 2,
        indentUnit: 2,
        matchBrackets: true,
    });

    window.debugEditor = CodeMirror.fromTextArea(document.getElementById('debugInput'), {
        mode: 'javascript',
        theme: 'material',
        lineNumbers: true,
        tabSize: 2,
        indentUnit: 2,
        matchBrackets: true,
    });
});