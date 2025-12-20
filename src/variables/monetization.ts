import { ReplaceVariable } from "@crowbartools/firebot-custom-scripts-types/types/modules/replace-variable-manager";
import { SOURCE_ID, EVENT_ID_SUPER_CHAT, EVENT_ID_SUPER_STICKER } from "../constants";

// Super Chats
export const ytSuperChatUser: ReplaceVariable = {
    definition: {
        handle: "ytSuperChatUser",
        description: "The name of the user who sent a Super Chat.",
        usage: "ytSuperChatUser",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_CHAT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorName ?? "";
    }
};

export const ytSuperChatAmount: ReplaceVariable = {
    definition: {
        handle: "ytSuperChatAmount",
        description: "The purchase amount of the Super Chat (number).",
        usage: "ytSuperChatAmount",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_CHAT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return String(eventData?.amount ?? "");
    }
};

export const ytSuperChatCurrency: ReplaceVariable = {
    definition: {
        handle: "ytSuperChatCurrency",
        description: "The currency of the Super Chat.",
        usage: "ytSuperChatCurrency",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_CHAT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.currency ?? "";
    }
};

export const ytSuperChatMessage: ReplaceVariable = {
    definition: {
        handle: "ytSuperChatMessage",
        description: "The message included with the Super Chat.",
        usage: "ytSuperChatMessage",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_CHAT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.message ?? "";
    }
};

export const ytSuperChatColor: ReplaceVariable = {
    definition: {
        handle: "ytSuperChatColor",
        description: "The color tier of the Super Chat (blue, lightblue, green, yellow, orange, magenta, red).",
        usage: "ytSuperChatColor",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_CHAT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.color ?? "";
    }
};

// Super Stickers
export const ytSuperStickerUser: ReplaceVariable = {
    definition: {
        handle: "ytSuperStickerUser",
        description: "The name of the user who sent a Super Sticker.",
        usage: "ytSuperStickerUser",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_STICKER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorName ?? "";
    }
};

export const ytSuperStickerAmount: ReplaceVariable = {
    definition: {
        handle: "ytSuperStickerAmount",
        description: "The purchase amount of the Super Sticker (number).",
        usage: "ytSuperStickerAmount",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_STICKER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return String(eventData?.amount ?? "");
    }
};

export const ytSuperStickerCurrency: ReplaceVariable = {
    definition: {
        handle: "ytSuperStickerCurrency",
        description: "The currency of the Super Sticker.",
        usage: "ytSuperStickerCurrency",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_STICKER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.currency ?? "";
    }
};

export const ytSuperStickerText: ReplaceVariable = {
    definition: {
        handle: "ytSuperStickerText",
        description: "The text description of the Super Sticker.",
        usage: "ytSuperStickerText",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_STICKER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.stickerText ?? "";
    }
};

export const ytSuperStickerUrl: ReplaceVariable = {
    definition: {
        handle: "ytSuperStickerUrl",
        description: "The URL of the Super Sticker image.",
        usage: "ytSuperStickerUrl",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_SUPER_STICKER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.stickerUrl ?? "";
    }
};