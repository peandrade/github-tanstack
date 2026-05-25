export interface GitHubUser {
  id: number
  login: string
  name: string
  avatar_url: string
  bio: string
  public_repos: number
  followers: number
  html_url: string
}

export interface GitHubRepos {
  id: number
  name: string
  description: string
  stargazers_count: number
  html_url: string
  language: string
}
