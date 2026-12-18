import { Component, Input, HostListener } from '@angular/core';
import { MessageModel } from '../../data/models/message.models';

@Component({
    imports: [],
    selector: 'message',
    styleUrl: './message.css',
    templateUrl: './message.html',
})
export class Message {
    @Input() message: MessageModel = {
        id: -1,
        author: {
            uid: '',
            username: 'undefined author',
            avatarPath: '',
        },
        content: 'undefined content',
    };

    @Input() own = false;
    @Input() first = true;
    @Input() last = true;

    contextMenuVisible = false;

    menuX = 0;
    menuY = 0;

    get initial(): string {
        return this.message.author.username.charAt(0).toUpperCase();
    }

    openContextMenu(event: MouseEvent) {
        event.preventDefault();

        if (this.contextMenuVisible) {
            this.contextMenuVisible = false;
            return;
        }

        this.contextMenuVisible = true;
    }

    async copyMessage() {
        try {
            await navigator.clipboard.writeText(this.message.content);
        } catch (error) {
            console.error('Failed to copy message:', error);
        }

        this.contextMenuVisible = false;
    }

    @HostListener('document:click')
    closeContextMenu() {
        this.contextMenuVisible = false;
    }

    @HostListener('document:keydown.escape')
    closeContextMenuOnEscape() {
        this.contextMenuVisible = false;
    }
}
