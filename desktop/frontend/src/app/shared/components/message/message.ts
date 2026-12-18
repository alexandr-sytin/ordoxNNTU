import { Component, Input } from '@angular/core';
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
            uid: '',                       // ← без этого будет ошибка компиляции
            username: 'undefined author',
            avatarPath: '',
        },
        content: 'undefined content',
    };
    @Input() own = false;
    @Input() first = true;
    @Input() last = true;

    get initial(): string {
        return this.message.author.username.charAt(0).toUpperCase();
    }
}
