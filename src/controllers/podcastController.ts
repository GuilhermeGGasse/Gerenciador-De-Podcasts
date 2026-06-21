import { IncomingMessage, ServerResponse } from "node:http";

import { listEpisodeService } from "../services/listEpisodeService.js"

export const getListEpisodes = async (req: IncomingMessage, res: ServerResponse) => {

    const content = await listEpisodeService();
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
        JSON.stringify(
        content)
    );
};