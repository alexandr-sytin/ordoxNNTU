import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ChatDraftsService {
    private readonly drafts = new Map<string, string>();

    get(key: string): string | undefined {
        return this.drafts.get(key);
    }

    set(key: string, value: string): void {
        if (value) this.drafts.set(key, value);
        else this.drafts.delete(key);
    }

    delete(key: string): void {
        this.drafts.delete(key);
    }
}
