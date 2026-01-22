import { Logger } from 'winston';
import { Context } from './context';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const COMMANDS_DIR = path.resolve(
    __dirname,
    'commands'
);

export interface CommandResult {
    success: boolean;
    message?: string;
    code?: string;
    data?: unknown;
}

export const runCommand = async (
    ctx: Context,
    args: string[],
    logger: Logger
): Promise<CommandResult> => {
    try {
        if (args.length === 0) {
            return {
                success: false,
                message: 'No command provided',
                code: 'NO_COMMAND',
            };
        }

        const commandName = args[0];
        const commandArgs = args.slice(1);

        const commandPath = path.join(COMMANDS_DIR, commandName);
        let commandModule: any;

        try {
            commandModule = await import(
                pathToFileURL(commandPath).href
            );
        } catch (err) {
            logger.debug(`Failed to import command at ${commandPath}`, err);
            return {
                success: false,
                message: `Command not found: ${commandName}`,
                code: 'COMMAND_NOT_FOUND',
            };
        }

        if (typeof commandModule.runCommand !== 'function') {
            return {
                success: false,
                message: `Invalid command module: ${commandName}`,
                code: 'INVALID_MODULE',
            };
        }

        return await commandModule.runCommand(ctx, commandArgs);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        logger.error('Command execution failed', error);
        return {
            success: false,
            message,
            code: 'EXECUTION_ERROR',
        };
    }
};
