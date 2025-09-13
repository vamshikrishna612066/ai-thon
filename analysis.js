function analyzeCode() {
    const code = window.codeEditor.getValue();
    let analysis = '';

    if (code.trim() === '') {
        analysis = 'Please enter some code to analyze.';
    } else {
        analysis += 'Code Analysis:\n\n';

        // Basic analysis
        if (code.includes('function')) {
            analysis += '- Contains function definitions\n';
        }
        if (code.includes('var ') || code.includes('let ') || code.includes('const ')) {
            analysis += '- Uses variable declarations\n';
        }
        if (code.includes('if ') || code.includes('else')) {
            analysis += '- Includes conditional statements\n';
        }
        if (code.includes('for ') || code.includes('while ')) {
            analysis += '- Has loops\n';
        }
        if (code.includes('console.log')) {
            analysis += '- Uses console logging\n';
        }

        // Line count
        const lines = code.split('\n').length;
        analysis += - Total lines: ${lines}\n;

        // Simple explanation
        analysis += '\nExplanation:\n';
        analysis += 'This code appears to be JavaScript. ';
        if (code.includes('function')) {
            analysis += 'It defines functions to perform specific tasks. ';
        }
        if (code.includes('if')) {
            analysis += 'It uses conditionals to make decisions. ';
        }
        if (code.includes('for')) {
            analysis += 'It includes loops for repetitive tasks. ';
        }
    }

    document.getElementById('analysisOutput').textContent = analysis;
}

document.getElementById('analyzeBtn').addEventListener('click', analyzeCode);