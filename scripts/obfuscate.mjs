
import fs from 'node:fs';
import path from 'node:path';
import JavaScriptObfuscator from 'javascript-obfuscator';

const BUILD_DIR = path.resolve('.next/static');

const options = {
    compact: true,

    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.3,

    deadCodeInjection: true,
    deadCodeInjectionThreshold: 0.1,

    identifierNamesGenerator: 'hexadecimal',

    renameGlobals: false,

    selfDefending: false,

    stringArray: true,
    stringArrayEncoding: ['base64'],
    stringArrayThreshold: 0.75,

    transformObjectKeys: true,

    unicodeEscapeSequence: false,

    disableConsoleOutput: false,
};

function obfuscateDirectory(directory) {
    if (!fs.existsSync(directory)) return;

    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            obfuscateDirectory(fullPath);
            continue;
        }

        if (!entry.isFile() || !entry.name.endsWith('.js')) {
            continue;
        }

        try {
            const source = fs.readFileSync(fullPath, 'utf8');

            const result = JavaScriptObfuscator.obfuscate(
                source,
                options
            );

            fs.writeFileSync(fullPath, result.getObfuscatedCode());

            console.log(`Obfuscated: ${fullPath}`);
        } catch (error) {
            console.error(`Failed: ${fullPath}`, error);
            process.exitCode = 1;
        }
    }
}

if (!fs.existsSync(BUILD_DIR)) {
    console.error('Next.js build directory not found!');
    process.exit(1);
}

obfuscateDirectory(BUILD_DIR);

console.log('JavaScript obfuscation completed!');
