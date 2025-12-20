import { FirebotModules } from "../main";
import {
    Masterchat,
    Action,
    stringify,
    AddSuperStickerItemAction,
    AddMembershipItemAction,
    AddMembershipMilestoneItemAction
} from "masterchat";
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

interface ChatMessagePart {
    type: 'text' | 'emote' | 'link';
    [key: string]: any;
}

export function attachMasterchatListeners(mc: Masterchat, modules: FirebotModules, prefix: string | undefined) {
    const { eventManager, frontendCommunicator, logger } = modules;

    mc.on("actions", (actions: Action[]) => {
        for (const action of actions) {
            switch (action.type) {
                case "addChatItemAction": {
                    const { authorName, authorChannelId, authorPhoto, isOwner, isModerator, isVerified, membership, message, id, timestamp } = action;
                    const messageText = stringify(message ?? []);

                    if (!messageText) break;

                    const eventData = {
                        // Extracted fields for variables
                        id,
                        username: authorName,
                        authorChannelId,
                        authorPhoto,
                        message: messageText,
                        timestamp: timestamp?.toISOString() ?? "",
                        isOwner,
                        isModerator,
                        isVerified,
                        isMember: !!membership,
                        // For debug variables
                        rawAction: action
                    };
                    eventManager.triggerEvent(SOURCE_ID, EVENT_ID_CHAT_MESSAGE, eventData);

                    const displayMessage = {
                        id,
                        username: authorName,
                        userId: authorChannelId,
                        rawText: messageText,
                        isMod: isModerator,
                        isBroadcaster: isOwner,
                        isVip: isVerified,
                        isSubscriber: !!membership,
                        parts: [{ type: 'text', text: messageText, position: 0, length: messageText.length } as ChatMessagePart]
                    };
                    if (prefix) {
                        const prefixText = `${prefix} `;
                        const len = prefixText.length;
                        displayMessage.rawText = `${prefixText}${displayMessage.rawText}`;
                        displayMessage.parts.forEach(part => { part.position += len; });
                        displayMessage.parts.unshift({ type: 'text', text: prefixText, position: 0, length: len } as ChatMessagePart);
                    }
                    frontendCommunicator.send('twitch:chat:message', displayMessage);
                    break;
                }
                case "addSuperChatItemAction": {
                    const { authorName, authorChannelId, amount, currency, color, message, id } = action;
                    const messageText = stringify(message ?? []);
                    const fullText = `Super Chat from ${authorName} for ${amount}: ${messageText}`;
                    logger.info(`[YouTube] ${fullText}`);

                    const eventData = {
                        id,
                        authorName,
                        authorChannelId,
                        amount,
                        currency,
                        color,
                        message: messageText,
                        fullText,
                        rawAction: action
                    };
                    eventManager.triggerEvent(SOURCE_ID, EVENT_ID_SUPER_CHAT, eventData);

                    const displayMessage = {
                        id,
                        username: authorName,
                        userId: authorChannelId,
                        rawText: fullText,
                        isMod: false,
                        isBroadcaster: false,
                        isVip: false,
                        isSubscriber: false,
                        parts: [{ type: 'text', text: fullText, position: 0, length: fullText.length } as ChatMessagePart]
                    };
                    frontendCommunicator.send('twitch:chat:message', displayMessage);
                    break;
                }
                case "addSuperStickerItemAction": {
                    const stickerAction = action as AddSuperStickerItemAction;
                    const { authorName, authorChannelId, amount, currency, stickerUrl, stickerText, id } = stickerAction;
                    const fullText = `Super Sticker from ${authorName} for ${amount} ${currency} (${stickerText})`;
                    logger.info(`[YouTube] ${fullText}`);

                    const eventData = {
                        id,
                        authorName,
                        authorChannelId,
                        amount,
                        currency,
                        stickerUrl,
                        stickerText,
                        fullText,
                        rawAction: action
                    };
                    eventManager.triggerEvent(SOURCE_ID, EVENT_ID_SUPER_STICKER, eventData);

                    const displayMessage = {
                        id,
                        username: authorName,
                        userId: authorChannelId,
                        rawText: fullText,
                        isMod: false,
                        isBroadcaster: false,
                        isVip: false,
                        isSubscriber: false,
                        parts: [{ type: 'text', text: fullText, position: 0, length: fullText.length } as ChatMessagePart]
                    };
                    frontendCommunicator.send('twitch:chat:message', displayMessage);
                    break;
                }
                case "addMembershipItemAction": {
                    const memberAction = action as AddMembershipItemAction;
                    const { authorName, authorChannelId, membership, id } = memberAction;
                    const level = memberAction.level ?? membership?.status ?? "";
                    const fullText = level ? `New Member: ${authorName} (${level})` : `New Member: ${authorName}`;
                    logger.info(`[YouTube] ${fullText}`);

                    const eventData = {
                        id,
                        authorName,
                        authorChannelId,
                        level,
                        fullText,
                        rawAction: action
                    };
                    eventManager.triggerEvent(SOURCE_ID, EVENT_ID_NEW_MEMBER, eventData);

                    const displayMessage = {
                        id,
                        username: authorName,
                        userId: authorChannelId,
                        rawText: fullText,
                        isMod: false,
                        isBroadcaster: false,
                        isVip: false,
                        isSubscriber: true,
                        parts: [{ type: 'text', text: fullText, position: 0, length: fullText.length } as ChatMessagePart]
                    };
                    frontendCommunicator.send('twitch:chat:message', displayMessage);
                    break;
                }
                case "addMembershipMilestoneItemAction": {
                    const milestoneAction = action as AddMembershipMilestoneItemAction;
                    const { authorName, authorChannelId, durationText, duration, id } = milestoneAction;
                    const level = milestoneAction.level ?? milestoneAction.membership?.status ?? "";
                    const messageText = stringify(milestoneAction.message ?? []);
                    const fullText = messageText
                        ? `Milestone: ${authorName} - ${durationText}: ${messageText}`
                        : `Milestone: ${authorName} - ${durationText}`;
                    logger.info(`[YouTube] ${fullText}`);

                    const eventData = {
                        id,
                        authorName,
                        authorChannelId,
                        level,
                        duration,
                        durationText,
                        message: messageText,
                        fullText,
                        rawAction: action
                    };
                    eventManager.triggerEvent(SOURCE_ID, EVENT_ID_MEMBERSHIP_MILESTONE, eventData);

                    const displayMessage = {
                        id,
                        username: authorName,
                        userId: authorChannelId,
                        rawText: fullText,
                        isMod: false,
                        isBroadcaster: false,
                        isVip: false,
                        isSubscriber: true,
                        parts: [{ type: 'text', text: fullText, position: 0, length: fullText.length } as ChatMessagePart]
                    };
                    frontendCommunicator.send('twitch:chat:message', displayMessage);
                    break;
                }
                case "membershipGiftPurchaseAction": {
                    const giftAction = action as any;
                    const { authorName, authorChannelId, amount, channelName, id } = giftAction;
                    const fullText = `${authorName} gifted ${amount} memberships!`;
                    logger.info(`[YouTube] ${fullText}`);

                    const eventData = {
                        id,
                        authorName,
                        authorChannelId,
                        giftCount: amount,
                        channelName,
                        fullText,
                        rawAction: action
                    };
                    eventManager.triggerEvent(SOURCE_ID, EVENT_ID_MEMBERSHIP_GIFT, eventData);

                    const displayMessage = {
                        id,
                        username: authorName,
                        userId: authorChannelId,
                        rawText: fullText,
                        isMod: false,
                        isBroadcaster: false,
                        isVip: false,
                        isSubscriber: true,
                        parts: [{ type: 'text', text: fullText, position: 0, length: fullText.length } as ChatMessagePart]
                    };
                    frontendCommunicator.send('twitch:chat:message', displayMessage);
                    break;
                }
                case "membershipGiftRedemptionAction": {
                    const redemptionAction = action as any;
                    const { authorName, authorChannelId, senderName, id } = redemptionAction;
                    const fullText = `${authorName} received a gifted membership from ${senderName}!`;
                    logger.info(`[YouTube] ${fullText}`);

                    const eventData = {
                        id,
                        authorName,
                        authorChannelId,
                        senderName,
                        fullText,
                        rawAction: action
                    };
                    eventManager.triggerEvent(SOURCE_ID, EVENT_ID_MEMBERSHIP_GIFT_RECEIVED, eventData);

                    const displayMessage = {
                        id,
                        username: authorName,
                        userId: authorChannelId,
                        rawText: fullText,
                        isMod: false,
                        isBroadcaster: false,
                        isVip: false,
                        isSubscriber: true,
                        parts: [{ type: 'text', text: fullText, position: 0, length: fullText.length } as ChatMessagePart]
                    };
                    frontendCommunicator.send('twitch:chat:message', displayMessage);
                    break;
                }
            }
        }
    });
}