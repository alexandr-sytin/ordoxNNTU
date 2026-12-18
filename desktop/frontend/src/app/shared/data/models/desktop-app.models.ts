export interface ServerModel {
    domain: string
    port: number
}

export interface ServerModel {
    domain: string
    port: number
    avatarDataUrl?: string
}
export interface ConfigModel {
    theme: string;
    servers: ServerModel[]
}
