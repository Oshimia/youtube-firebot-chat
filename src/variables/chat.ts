import { ReplaceVariable } from "@crowbartools/firebot-custom-scripts-types/types/modules/replace-variable-manager";
import { SOURCE_ID, EVENT_ID_CHAT_MESSAGE } from "../constants";

export const ytChatUser: ReplaceVariable = {
    definition: {
        handle: "ytChatUser",
        description: "The name of the user who sent a chat message.",
        usage: "ytChatUser",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.username ?? "";
    }
};

export const ytChatMessage: ReplaceVariable = {
    definition: {
        handle: "ytChatMessage",
        description: "The text content of the chat message.",
        usage: "ytChatMessage",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.message ?? "";
    }
};

export const ytChatMessageId: ReplaceVariable = {
    definition: {
        handle: "ytChatMessageId",
        description: "The unique ID of the chat message.",
        usage: "ytChatMessageId",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.id ?? "";
    }
};

export const ytChatTimestamp: ReplaceVariable = {
    definition: {
        handle: "ytChatTimestamp",
        description: "The ISO timestamp of when the chat message was sent.",
        usage: "ytChatTimestamp",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.timestamp ?? "";
    }
};

export const ytChatAuthorChannelId: ReplaceVariable = {
    definition: {
        handle: "ytChatAuthorChannelId",
        description: "The YouTube channel ID of the user who sent the message.",
        usage: "ytChatAuthorChannelId",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorChannelId ?? "";
    }
};

export const ytChatAuthorPhoto: ReplaceVariable = {
    definition: {
        handle: "ytChatAuthorPhoto",
        description: "The URL of the author's profile photo.",
        usage: "ytChatAuthorPhoto",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorPhoto ?? "";
    }
};

export const ytChatIsVerified: ReplaceVariable = {
    definition: {
        handle: "ytChatIsVerified",
        description: "Whether the author has a verified badge (true/false).",
        usage: "ytChatIsVerified",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.isVerified ? "true" : "false";
    }
};

export const ytChatIsOwner: ReplaceVariable = {
    definition: {
        handle: "ytChatIsOwner",
        description: "Whether the author is the channel owner (true/false).",
        usage: "ytChatIsOwner",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.isOwner ? "true" : "false";
    }
};

export const ytChatIsModerator: ReplaceVariable = {
    definition: {
        handle: "ytChatIsModerator",
        description: "Whether the author is a channel moderator (true/false).",
        usage: "ytChatIsModerator",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.isModerator ? "true" : "false";
    }
};