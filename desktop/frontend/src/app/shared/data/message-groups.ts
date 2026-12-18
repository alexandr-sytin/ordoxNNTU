import { MessageModel } from './models/message.models';

export interface MessageGroup {
    key: number;
    authorUid: string;
    isOwn: boolean;
    messages: MessageModel[];
}
export function groupMessages(messages: MessageModel[], currentUserUid?: string): MessageGroup[] {
    const groups: MessageGroup[] = [];

    for (const message of messages) {
        const last = groups[groups.length - 1];
        if (last && last.authorUid === message.author.uid) {
            last.messages.push(message);
            continue;
        }
        groups.push({
            key: message.id,
            authorUid: message.author.uid,
            isOwn: currentUserUid !== undefined && message.author.uid === currentUserUid,
            messages: [message],
        });
    }

    return groups;
}
