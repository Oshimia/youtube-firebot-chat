export interface SuperChatPayload {
    authorName: string;
    amount: string;
    message: string;
    fullText: string;
}

export interface SuperStickerPayload {
    authorName: string;
    amount: string;
    sticker: { name: string; url: string; };
    fullText: string;
}

export interface MembershipPayload {
    authorName: string;
    level?: string;
    fullText: string;
}

export interface ChatMessagePayload {
    username: string;
    rawText: string;
    chatMessage: any;
}
