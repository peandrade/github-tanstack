import { useQuery } from "@tanstack/react-query"
import { githubService } from "../services/githubService"
import type { GitHubUser } from "../types/gitHubUser"

export const useGitHubUser = (busca: string) => {
    return useQuery({
        queryKey: ['usuario', busca],
        queryFn: () => githubService.buscarUsuario(busca),
        enabled: !!busca
    })
}

export const useGitHubRepos = (busca: string, user: GitHubUser | undefined) => {
    return useQuery({
        queryKey: ['repos', busca],
        queryFn: () => githubService.buscarRepos(busca),
        enabled: !!busca && !!user
    })
}