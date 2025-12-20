import { ReplaceVariable } from "@crowbartools/firebot-custom-scripts-types/types/modules/replace-variable-manager";
import {
    SOURCE_ID,
    EVENT_ID_CHAT_MESSAGE,
    EVENT_ID_SUPER_CHAT,
    EVENT_ID_SUPER_STICKER,
    EVENT_ID_NEW_MEMBER,
    EVENT_ID_MEMBERSHIP_MILESTONE,
    EVENT_ID_MEMBERSHIP_GIFT,
    EVENT_ID_MEMBERSHIP_GIFT_RECEIVED
} from "../constants";

// Debug variables that output raw masterchat action data as JSON.
export const ytDebugChatRawData: ReplaceVariable = {
    definition: {
        handle: "ytDebugChatRawData",
        description: "Outputs the complete raw masterchat action data as JSON for debugging purposes.",
        usage: "ytDebugChatRawData",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_CHAT_MESSAGE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return JSON.stringify(eventData?.rawAction ?? eventData, null, 2);
    }
};

export const ytDebugSuperChatRawData: ReplaceVariable = {
    definition: {
        handle: "ytDebugSuperChatRawData",
        description: "Outputs the complete raw Super Chat action data as JSON for debugging.",
        usage: "ytDebugSuperChatRawData",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_CHAT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return JSON.stringify(eventData?.rawAction ?? eventData, null, 2);
    }
};

export const ytDebugSuperStickerRawData: ReplaceVariable = {
    definition: {
        handle: "ytDebugSuperStickerRawData",
        description: "Outputs the complete raw Super Sticker action data as JSON for debugging.",
        usage: "ytDebugSuperStickerRawData",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_STICKER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return JSON.stringify(eventData?.rawAction ?? eventData, null, 2);
    }
};

export const ytDebugNewMemberRawData: ReplaceVariable = {
    definition: {
        handle: "ytDebugNewMemberRawData",
        description: "Outputs the complete raw New Member action data as JSON for debugging.",
        usage: "ytDebugNewMemberRawData",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_NEW_MEMBER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return JSON.stringify(eventData?.rawAction ?? eventData, null, 2);
    }
};

export const ytDebugMilestoneRawData: ReplaceVariable = {
    definition: {
        handle: "ytDebugMilestoneRawData",
        description: "Outputs the complete raw Milestone action data as JSON for debugging.",
        usage: "ytDebugMilestoneRawData",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_MILESTONE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return JSON.stringify(eventData?.rawAction ?? eventData, null, 2);
    }
};

export const ytDebugGiftRawData: ReplaceVariable = {
    definition: {
        handle: "ytDebugGiftRawData",
        description: "Outputs the complete raw Gift Purchase action data as JSON for debugging.",
        usage: "ytDebugGiftRawData",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_GIFT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return JSON.stringify(eventData?.rawAction ?? eventData, null, 2);
    }
};

export const ytDebugGiftReceivedRawData: ReplaceVariable = {
    definition: {
        handle: "ytDebugGiftReceivedRawData",
        description: "Outputs the complete raw Gift Received action data as JSON for debugging.",
        usage: "ytDebugGiftReceivedRawData",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_GIFT_RECEIVED}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return JSON.stringify(eventData?.rawAction ?? eventData, null, 2);
    }
};
