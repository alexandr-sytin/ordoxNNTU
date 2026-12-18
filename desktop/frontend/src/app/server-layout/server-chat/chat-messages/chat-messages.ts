import {
    afterNextRender,
    Component,
    computed,
    effect,
    ElementRef,
    inject,
    Injector,
    untracked,
    viewChild,
} from '@angular/core';
import { ChatManager } from '../../../shared/services/managers/chat-manager';
import { Message } from '../../../shared/components/message/message';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { groupMessages } from '../../../shared/data/message-groups';

@Component({
    imports: [Message],
    selector: 'chat-messages',
    styleUrl: './chat-messages.css',
    templateUrl: './chat-messages.html',
})
export class ChatMessages {
    chatManager = inject(ChatManager);
    chatMessages = this.chatManager.messages;
    private auth = inject(AuthService);
    groups = computed(() =>                                                  // ← новый
        groupMessages(this.chatMessages(), this.auth.currentUser()?.uid),
    );
    injector = inject(Injector);

    private host = inject<ElementRef<HTMLElement>>(ElementRef)

    constructor() {

    }
}
