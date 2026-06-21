import { repositoryPodcast } from "../repositories/podcasts-repository.js";

export const listEpisodeService = async () => {
    const data = await repositoryPodcast();

    return data;
}