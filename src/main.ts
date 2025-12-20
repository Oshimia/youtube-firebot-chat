import { Firebot } from "@crowbartools/firebot-custom-scripts-types";
import { Masterchat } from "masterchat";
import axios from "axios";
import { registerEvents } from "./modules/firebot-setup";
import { attachMasterchatListeners } from "./modules/masterchat-listeners";
import * as youtubeVariables from "./variables";

interface ScriptParams {
    youtubeChannelId: string;
    prefix: string;
}

export type FirebotModules = Firebot.CustomScript<ScriptParams>['run'] extends (request: { modules: infer M }) => void ? M : never;

const POLLING_INTERVAL_MS = 10000; // 10 seconds

const findLiveVideoId = async (channelId: string): Promise<string | null> => {
    try {
        const { data } = await axios.get(`https://www.youtube.com/channel/${channelId}/live`);
        const match = data.match(/"canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([^"]+)"/);
        if (match) {
            return match[1];
        }
        return null;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            // This can happen if the channel has never gone live or the /live endpoint doesn't exist for it.
            // It does not necessarily mean the channel is offline.
            return null;
        }
        // Re-throw other errors
        throw error;
    }
};

const script: Firebot.CustomScript<ScriptParams> = {
    getScriptManifest: () => {
        return {
            name: "YouTube Chat",
            description: "Watches for and emits events related to a YouTube channel's chat",
            author: "Oshimia",
            version: "1.0",
            firebotVersion: "5",
        };
    },

    getDefaultParameters: () => {
        return {
            youtubeChannelId: {
                type: "string",
                default: "",
                description: "The YouTube channel ID to monitor for chat messages."
            },
            prefix: {
                type: "string",
                default: "[YT]",
                description: "The prefix to apply to chat messages displayed in the dashboard."
            }
        };
    },

    run: ({ parameters, modules, firebot }) => {
        const { logger, replaceVariableManager } = modules;

        registerEvents(modules.eventManager);

        // Register all imported variables
        Object.values(youtubeVariables).forEach(variable => {
            replaceVariableManager.registerReplaceVariable(variable);
        });

        if (!parameters.youtubeChannelId) {
            logger.warn('YouTube Channel ID is not configured. The script will not run.');
            return;
        }

        const connectToChat = async (videoId: string) => {
            try {
                const mc = await Masterchat.init(videoId);
                logger.info(`Successfully connected to YouTube chat for channel: ${parameters.youtubeChannelId}`);

                const restartPolling = () => {
                    logger.info('Stream ended or connection lost. Restarting polling for a new livestream.');
                    // Use setTimeout to avoid immediate, rapid restart loops in case of persistent errors.
                    setTimeout(() => pollForLiveStream(), POLLING_INTERVAL_MS);
                };

                attachMasterchatListeners(mc, modules, parameters.prefix);

                mc.on('end', () => restartPolling());
                mc.on('error', (err) => {
                    logger.warn(`[YouTube Chat] Connection error: ${err.message}.`);
                    restartPolling();
                });

                mc.listen();
            } catch (err: any) { logger.warn(`[YouTube Chat] Error during connection: ${err.message}`); setTimeout(() => pollForLiveStream(), POLLING_INTERVAL_MS); }
        };

        const pollForLiveStream = async () => {
            try {
                const videoId = await findLiveVideoId(parameters.youtubeChannelId);

                if (videoId) {
                    logger.info(`Found active livestream with video ID: ${videoId}. Connecting to chat...`);
                    await connectToChat(videoId);
                } else {
                    logger.info(`No active livestream found. Checking again in ${POLLING_INTERVAL_MS / 1000} seconds.`);
                    setTimeout(pollForLiveStream, POLLING_INTERVAL_MS);
                }
            } catch (err: any) {
                logger.warn(`[YouTube Chat] Error while polling for livestream: ${err.message}. Retrying in ${POLLING_INTERVAL_MS / 1000} seconds.`);
                setTimeout(pollForLiveStream, POLLING_INTERVAL_MS);
            }
        };

        pollForLiveStream();
    }
};

export default script;
