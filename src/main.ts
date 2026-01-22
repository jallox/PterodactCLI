import { createLogger } from "./logger/logger";
import { loadConfig } from "./config/config";
import { Context } from "./core/context";
import { runCommand } from "./core/commandhandler";
import { log } from "node:console";
const config = loadConfig();

const logger = createLogger(config["log-file"], config["log-level"]);

const startLogger = () => {
    logger.info(`Logger initialized with config settings. [log-file: ${config["log-file"]}, log-level: ${config["log-level"]}]`);
}

const defineContext = () => {
    // starter context with empty values, use login <profile-name> to set panel values
    return new Context(
        "",
        "",
        logger,
        config
    );
}

startLogger();
const context = defineContext();


// Read for arguments and execute commands
const args = process.argv.slice(2);

runCommand(context, args, logger)
    .then(result => {
        if (result.success) {
            logger.info(`Command executed successfully: ${result.message}`);
        } else {
            logger.error(`Command execution failed: ${result.message} (Code: ${result.code})`);
        }
    })
    .catch(error => {
        logger.error(`Unexpected error: ${error.message}`);
    });


export {logger, context};