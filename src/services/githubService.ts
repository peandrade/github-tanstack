import type { GitHubRepos, GitHubUser } from "../types/gitHubUser";
import { api } from "./api";

export const githubService = {
    buscarUsuario: async (username: string): Promise<GitHubUser> => {
        const { data } = await api.get<GitHubUser>(`/users/${username}`)
        console.log(data)
        return data
    },

    buscarRepos: async (username: string): Promise<GitHubRepos[]> => {
        const { data } = await api.get<GitHubRepos[]>(`/users/${username}/repos`)
        return data
    }
}