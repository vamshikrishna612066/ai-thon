function debugCode() {
    const code = window.debugEditor.getValue();
    let suggestions = '';

    if (code.trim() === '') {
        suggestions = 'Please enter some code to debug.';
    } else {
        suggestions += 'Debug Suggestions:\n\n';

        // Check for common issues
        if (!code.includes(';') && code.split('\n').length > 1) {
            suggestions += '- Consider adding semicolons at the end of statements (though optional in JS)\n';
        }

        if (code.match(/\bvar\s+\w+\s*=/g)) {
            suggestions += '- Using var may lead to hoisting issues; consider let or const\n';
        }

        if (code.includes('console.log(') && !code.includes(')')) {
            suggestions += '- Unclosed parentheses in console.log\n';
        }

        if (code.match(/\bundefined\b/)) {
            suggestions += '- Code references undefined variables; check variable declarations\n';
        }

        if (code.includes('==') && !code.includes('===')) {
            suggestions += '- Using == instead of === may cause type coercion issues\n';
        }

        if (code.split('{').length !== code.split('}').length) {
            suggestions += '- Mismatched braces; check opening and closing braces\n';
        }

        if (code.split('(').length !== code.split(')').length) {
            suggestions += '- Mismatched parentheses; check opening and closing parentheses\n';
        }

        if (suggestions === 'Debug Suggestions:\n\n') {
            suggestions += '- No obvious errors detected. Code looks good!\n';
        }

        // Try to run the code safely (in a try-catch)
        try {
            // Note: This is dangerous and not recommended for production
            // For demo purposes only
            eval(code);
            suggestions += '\n- Code executed without runtime errors\n';
        } catch (error) {
            suggestions += \n- Runtime error: ${error.message}\n;
        }
    }

    document.getElementById('debugOutput').textContent = suggestions;
}

document.getElementById('debugBtn').addEventListener('click', debugCode);