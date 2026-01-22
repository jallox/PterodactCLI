import axios from "axios";
import type { Logger } from "winston";

export class Context {
    constructor(
        public panelUrl: string,
        public apiKey: string,
        public logger: Logger,
        public config: Record<string, any>
    ) { }

    private headers() {
        return {
            Authorization: `Bearer ${this.apiKey}`,
            Accept: "application/json",
            "Content-Type": "application/json"
        };
    }

    async get(path: string) {
        const url = `${this.panelUrl}${path}`;
        this.logger.debug(`GET ${url}`);

        const res = await axios.get(url, { headers: this.headers() });
        this.logger.debug(`RESPONSE ${res.status} ${JSON.stringify(res.data)}`);

        return res.data;
    }

    async getConfig() {
        return this.config;
    }
}
