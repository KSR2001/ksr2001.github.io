export type ProjectRepository = {
  label: { en: string; de: string };
  url: string;
};

const repositoryPath = /^https:\/\/github\.com\/[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9._-]+$/;

export function isGitHubRepositoryUrl(value: unknown): value is string {
  return typeof value === 'string' && repositoryPath.test(value) &&
    !value.endsWith('/.') && !value.endsWith('/..');
}
