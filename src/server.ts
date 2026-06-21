import * as http from "http";
import 'dotenv/config'

const PORT = process.env.PORT ?? 3333

import { getListEpisodes } from "./controllers/podcastController.js";

const server = http.createServer(
    (req: http.IncomingMessage, res: http.ServerResponse) => {

        if(req.method === "GET")
        {
              getListEpisodes(req, res);
        }
    }
)

server.listen(3333, () => {
    console.log(`servidor rodando na porta: ${PORT}`)
})