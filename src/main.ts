import { createLogger } from "./logger/logger";
import { loadConfig } from "./config/config";
import { ColorWritter, ListWritter, TableWritter } from "./core/console/writter";

const config = loadConfig();


const startLogger = () => {
    const logger = createLogger(config["log-file"], config["log-level"]);
    logger.info(`Logger initialized with config settings. [log-file: ${config["log-file"]}, log-level: ${config["log-level"]}]`);
}






startLogger();






 