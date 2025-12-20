import { ReplaceVariable } from "@crowbartools/firebot-custom-scripts-types/types/modules/replace-variable-manager";
import {
    SOURCE_ID,
    EVENT_ID_NEW_MEMBER,
    EVENT_ID_MEMBERSHIP_MILESTONE,
    EVENT_ID_MEMBERSHIP_GIFT,
    EVENT_ID_MEMBERSHIP_GIFT_RECEIVED
} from "../constants";

// New members
export const ytNewMemberUser: ReplaceVariable = {
    definition: {
        handle: "ytNewMemberUser",
        description: "The name of the new member.",
        usage: "ytNewMemberUser",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_NEW_MEMBER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorName ?? "";
    }
};

export const ytNewMemberLevel: ReplaceVariable = {
    definition: {
        handle: "ytNewMemberLevel",
        description: "The membership level of the new member.",
        usage: "ytNewMemberLevel",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_NEW_MEMBER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.level ?? "";
    }
};

export const ytNewMemberChannelId: ReplaceVariable = {
    definition: {
        handle: "ytNewMemberChannelId",
        description: "The YouTube channel ID of the new member.",
        usage: "ytNewMemberChannelId",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_NEW_MEMBER}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorChannelId ?? "";
    }
};

// Membership milestones
export const ytMilestoneUser: ReplaceVariable = {
    definition: {
        handle: "ytMilestoneUser",
        description: "The name of the user who reached a membership milestone.",
        usage: "ytMilestoneUser",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_MILESTONE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorName ?? "";
    }
};

export const ytMilestoneDuration: ReplaceVariable = {
    definition: {
        handle: "ytMilestoneDuration",
        description: "The membership duration in seconds.",
        usage: "ytMilestoneDuration",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_MILESTONE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return String(eventData?.duration ?? "");
    }
};

export const ytMilestoneDurationText: ReplaceVariable = {
    definition: {
        handle: "ytMilestoneDurationText",
        description: "Human readable membership duration (e.g. 'Member for 11 months').",
        usage: "ytMilestoneDurationText",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_MILESTONE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.durationText ?? "";
    }
};

export const ytMilestoneMessage: ReplaceVariable = {
    definition: {
        handle: "ytMilestoneMessage",
        description: "The milestone message from the member.",
        usage: "ytMilestoneMessage",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_MILESTONE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.message ?? "";
    }
};

export const ytMilestoneLevel: ReplaceVariable = {
    definition: {
        handle: "ytMilestoneLevel",
        description: "The membership level of the user who hit a milestone.",
        usage: "ytMilestoneLevel",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_MILESTONE}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.level ?? "";
    }
};

// Membership gift purchases
export const ytGiftUser: ReplaceVariable = {
    definition: {
        handle: "ytGiftUser",
        description: "The name of the user who gifted memberships.",
        usage: "ytGiftUser",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_GIFT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorName ?? "";
    }
};

export const ytGiftCount: ReplaceVariable = {
    definition: {
        handle: "ytGiftCount",
        description: "The number of memberships gifted.",
        usage: "ytGiftCount",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_GIFT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return String(eventData?.giftCount ?? "");
    }
};

export const ytGiftChannelName: ReplaceVariable = {
    definition: {
        handle: "ytGiftChannelName",
        description: "The channel name for which memberships were gifted.",
        usage: "ytGiftChannelName",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_GIFT}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.channelName ?? "";
    }
};

// Membership gift redemptions
export const ytGiftReceivedUser: ReplaceVariable = {
    definition: {
        handle: "ytGiftReceivedUser",
        description: "The name of the user who received a gifted membership.",
        usage: "ytGiftReceivedUser",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_GIFT_RECEIVED}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.authorName ?? "";
    }
};

export const ytGiftReceivedSender: ReplaceVariable = {
    definition: {
        handle: "ytGiftReceivedSender",
        description: "The name of the user who gifted the membership.",
        usage: "ytGiftReceivedSender",
        possibleDataOutput: ["text"],
        triggers: { event: [`${SOURCE_ID}:${EVENT_ID_MEMBERSHIP_GIFT_RECEIVED}`] }
    },
    evaluator: async (trigger) => {
        const eventData = trigger?.metadata?.eventData as any;
        return eventData?.senderName ?? "";
    }
};