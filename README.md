# YouTube Chat Integration for Firebot

A Firebot custom script that integrates YouTube live chat events into Firebot, enabling automation and interaction with YouTube live streams. It's important to note that only chat messages and events are currently tested. None of the paid features are tested, and should not be relied on for a monotized stream.  

## Features

- **Real-time YouTube Chat Monitoring**: Captures all YouTube live chat events using the Masterchat library. This has been tested.
- **Event Support**: Handles chat messages, Super Chats, Super Stickers, memberships, milestones, and gifts
- **Variable System**: Access information from each event type through Firebot variables
- **Debug Variables**: Inspect raw masterchat data for troubleshooting

## Setup

1. Create a new repo based off this template (Click "Use this Template" above) or simply fork it
2. `npm install`

## Building

**Dev:**
```bash
npm run build:dev
```
- Automatically copies the compiled .js to Firebot's scripts folder.

**Release:**
```bash
npm run build
```
- Copy .js from `/dist`

---

## Events

The script registers the following events in Firebot:

| Event ID | Description |
|----------|-------------|
| `youtube-chat-message` | Regular chat message from a viewer |
| `youtube-super-chat` | Super Chat (paid message) |
| `youtube-super-sticker` | Super Sticker (paid animated sticker) |
| `youtube-new-member` | New channel membership |
| `youtube-membership-milestone` | Membership milestone (e.g., "Member for 6 months") |
| `youtube-membership-gift` | User gifted memberships to others |
| `youtube-membership-gift-received` | User received a gifted membership |

Again, please note that only the chat message event has been tested.
---

## Variables

### Chat Message Variables

Available when `youtube-chat-message` event triggers:

| Variable | Description |
|----------|-------------|
| `$ytChatUser` | The name of the user who sent the message |
| `$ytChatMessage` | The text content of the message |
| `$ytChatMessageId` | Unique ID of the message |
| `$ytChatTimestamp` | ISO timestamp when the message was sent |
| `$ytChatAuthorChannelId` | YouTube channel ID of the sender |
| `$ytChatAuthorPhoto` | URL of the sender's profile photo |
| `$ytChatIsVerified` | "true" or "false" - whether user has verified badge |
| `$ytChatIsOwner` | "true" or "false" - whether user is the channel owner |
| `$ytChatIsModerator` | "true" or "false" - whether user is a moderator |

## All following variables are untested

### Super Chat Variables

Available when `youtube-super-chat` event triggers:

| Variable | Description |
|----------|-------------|
| `$ytSuperChatUser` | Name of the user who sent the Super Chat |
| `$ytSuperChatAmount` | Purchase amount (number) |
| `$ytSuperChatCurrency` | Currency code (e.g., "USD") |
| `$ytSuperChatMessage` | Message included with the Super Chat |
| `$ytSuperChatColor` | Color tier (blue, lightblue, green, yellow, orange, magenta, red) |

### Super Sticker Variables

Available when `youtube-super-sticker` event triggers:

| Variable | Description |
|----------|-------------|
| `$ytSuperStickerUser` | Name of the user who sent the Super Sticker |
| `$ytSuperStickerAmount` | Purchase amount (number) |
| `$ytSuperStickerCurrency` | Currency code |
| `$ytSuperStickerText` | Text description of the sticker |
| `$ytSuperStickerUrl` | URL of the sticker image |

### New Member Variables

Available when `youtube-new-member` event triggers:

| Variable | Description |
|----------|-------------|
| `$ytNewMemberUser` | Name of the new member |
| `$ytNewMemberLevel` | Membership level/tier |
| `$ytNewMemberChannelId` | YouTube channel ID of the new member |

### Membership Milestone Variables

Available when `youtube-membership-milestone` event triggers:

| Variable | Description |
|----------|-------------|
| `$ytMilestoneUser` | Name of the user who hit the milestone |
| `$ytMilestoneDuration` | Membership duration in seconds |
| `$ytMilestoneDurationText` | Human-readable duration (e.g., "Member for 11 months") |
| `$ytMilestoneMessage` | Optional message from the member |
| `$ytMilestoneLevel` | Membership level/tier |

### Membership Gift Variables

Available when `youtube-membership-gift` event triggers:

| Variable | Description |
|----------|-------------|
| `$ytGiftUser` | Name of the user who gifted memberships |
| `$ytGiftCount` | Number of memberships gifted |
| `$ytGiftChannelName` | Channel name for which memberships were gifted |

### Membership Gift Received Variables

Available when `youtube-membership-gift-received` event triggers:

| Variable | Description |
|----------|-------------|
| `$ytGiftReceivedUser` | Name of the user who received the gift |
| `$ytGiftReceivedSender` | Name of the user who sent the gift |

### Debug Variables

These variables output the complete raw masterchat action data as JSON for debugging:

| Variable | Event Type |
|----------|------------|
| `$ytDebugChatRawData` | Chat messages |
| `$ytDebugSuperChatRawData` | Super Chats |
| `$ytDebugSuperStickerRawData` | Super Stickers |
| `$ytDebugNewMemberRawData` | New members |
| `$ytDebugMilestoneRawData` | Milestones |
| `$ytDebugGiftRawData` | Gift purchases |
| `$ytDebugGiftReceivedRawData` | Gift redemptions |

---

## Technical Notes

- The script uses the [Masterchat](https://github.com/holodata/masterchat) library to connect to YouTube live chat. This library appears to be unmaintained for the last 3 years, but based on my ability to collect chat message information still works for now.
- All events include a `rawAction` field containing the complete masterchat action object.
- The script automatically displays YouTube events in Firebot's chat window with a configurable prefix.
- I would have preferred to use the official YouTube API, but it *sucks*. 