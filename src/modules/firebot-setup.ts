import { FirebotModules } from "../main";
import {
    SOURCE_ID,
    EVENT_ID_CHAT_MESSAGE,
    EVENT_ID_SUPER_CHAT,
    EVENT_ID_SUPER_STICKER,
    EVENT_ID_NEW_MEMBER
} from "../constants";

export function registerEvents(eventManager: FirebotModules['eventManager']) {
    eventManager.registerEventSource({
        id: SOURCE_ID,
        name: 'YouTube Chat',
        events: [
            {
                id: EVENT_ID_CHAT_MESSAGE,
                name: 'YouTube Chat Message Received',
                description: 'When a YouTube chat message is received.'
            },
            {
                id: EVENT_ID_SUPER_CHAT,
                name: 'YouTube Super Chat Received',
                description: 'When a Super Chat is received.'
            },
            {
                id: EVENT_ID_SUPER_STICKER,
                name: 'YouTube Super Sticker Received',
                description: 'When a Super Sticker is received.'
            },
            {
                id: EVENT_ID_NEW_MEMBER,
                name: 'YouTube New Member',
                description: 'When a user becomes a new member.'
            }
        ]
    });
}
