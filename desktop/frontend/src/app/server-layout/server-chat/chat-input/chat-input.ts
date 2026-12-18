import { Component, computed, effect, inject, untracked } from '@angular/core';
import { ChatManager } from '../../../shared/services/managers/chat-manager';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ServersManager } from '../../../shared/services/managers/servers-manager';
import { Subscription } from 'rxjs';
import { ChatDraftsService } from '../../../shared/services/managers/chat-drafts.service';

@Component({
    imports: [ReactiveFormsModule],
    selector: 'chat-input',
    styleUrl: './chat-input.css',
    templateUrl: './chat-input.html',
})
export class ChatInput {
    chatManager: ChatManager = inject(ChatManager);
    private readonly serversManager = inject(ServersManager);
    private readonly draftStore = inject(ChatDraftsService);
    private activeDraftKey: string | null = null;
    private readonly inputChanges: Subscription;

    chatInput = new FormControl('', { nonNullable: true });
    selectedChannel = computed((): string => {
        const channel = this.chatManager.selectedTextChannel();
        if (!channel) {
            return "choose-the-channel";
        }
        return channel.name;
    })

    constructor() {
        this.inputChanges = this.chatInput.valueChanges.subscribe(value => {
            if (this.activeDraftKey !== null) {
                this.draftStore.set(this.activeDraftKey, value);
            }
        });

        effect(() => {
            const server = this.serversManager.currentServer();
            const channel = this.chatManager.selectedTextChannel();
            const key = server && channel
                ? `${server.domain.trim().toLowerCase()}:${server.port}:${channel.uid}`
                : null;

            if (key === this.activeDraftKey) return;

            this.activeDraftKey = key;
            untracked(() => this.chatInput.setValue(key ? this.draftStore.get(key) ?? '' : '', { emitEvent: false }));
        });
    }

    sendMessage() {
        if (!this.chatInput.value.trim()) return;
        this.chatManager.sendMessage(this.chatInput.value);
        if (this.activeDraftKey !== null) this.draftStore.delete(this.activeDraftKey);
        this.chatInput.reset('', { emitEvent: false });
    }
}

