import yaml from 'js-yaml';
import fs from 'fs';

const loadConfig = () => {
    const configPath = './src/config/saves/config.yml';
    const fileContents = fs.readFileSync(configPath, 'utf8');
    return yaml.load(fileContents) as {
        "log-file": string;
        "log-level": string;
    };
};




export { loadConfig };