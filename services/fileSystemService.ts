

import type { ProjectFile } from '../types';

function getMimeTypeFromPath(path: string): string {
    const extension = path.split('.').pop()?.toLowerCase();
    switch (extension) {
        case 'png': return 'image/png';
        case 'jpg':
        case 'jpeg': return 'image/jpeg';
        case 'gif': return 'image/gif';
        case 'svg': return 'image/svg+xml';
        default: return 'application/octet-stream';
    }
}

async function processFileList(fileList: FileList): Promise<ProjectFile[]> {
    const supportedExtensions = ['.py', '.md', '.txt', '.json', '.yml', '.css', '.js', '.ts', '.tsx', '.html', '.svg', '.png', '.jpg', '.jpeg', '.gif'];
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg'];

    const supportedFiles = Array.from(fileList).filter(file => 
        supportedExtensions.some(ext => file.name.endsWith(ext))
    );
    
    const projectFiles: ProjectFile[] = await Promise.all(
        supportedFiles.map(async (file) => {
            const path = (file as any).webkitRelativePath || file.name;
            const isImage = imageExtensions.some(ext => file.name.endsWith(ext));

            if (isImage) {
                const dataUrl = await new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result as string);
                    reader.onerror = error => reject(error);
                    reader.readAsDataURL(file);
                });
                return { path, content: dataUrl };
            } else {
                const content = await file.text();
                return { path, content };
            }
        })
    );

    return projectFiles;
}

function downloadFile(filename: string, content: string | Blob) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

const MAX_GITHUB_FILES_TO_FETCH = 250;

async function fetchFilesFromGitHubRepo(repoUrl: string): Promise<ProjectFile[]> {
    const urlMatch = repoUrl.match(/github\.com\/([^\/]+\/[^\/]+)/);
    if (!urlMatch) {
        throw new Error("Invalid GitHub repository URL. Expected format: https://github.com/owner/repo");
    }
    const repoPath = urlMatch[1];

    // 1. Get default branch
    let defaultBranch = '';
    try {
        const repoInfoResponse = await fetch(`https://api.github.com/repos/${repoPath}`);
        if (!repoInfoResponse.ok) {
            if (repoInfoResponse.status === 403) {
                 const errorDetails = await repoInfoResponse.json().catch(() => ({}));
                 throw new Error(`GitHub API rate limit exceeded when fetching repo info. ${errorDetails.message || ''} For large public repos, this can happen quickly.`);
            }
            throw new Error(`Could not fetch repository info (status: ${repoInfoResponse.status}).`);
        }
        const repoInfo = await repoInfoResponse.json();
        defaultBranch = repoInfo.default_branch;
    } catch(e) {
        throw new Error(`Failed to get default branch for repo. ${e instanceof Error ? e.message : 'Please check the URL and your network connection.'}`);
    }

    if (!defaultBranch) {
        throw new Error("Could not determine the default branch for the repository.");
    }
    
    // 2. Get file tree for the default branch
    let treeData;
    const treeResponse = await fetch(`https://api.github.com/repos/${repoPath}/git/trees/${defaultBranch}?recursive=1`);

    if (!treeResponse.ok) {
        if (treeResponse.status === 403) {
             const errorDetails = await treeResponse.json().catch(() => ({}));
             throw new Error(`GitHub API rate limit exceeded while fetching file tree. ${errorDetails.message || ''}`);
        }
        throw new Error(`Could not fetch the file tree for branch '${defaultBranch}' (status: ${treeResponse.status}). The repository might be private or empty.`);
    }
    
    treeData = await treeResponse.json();

    if (treeData.truncated) {
        console.warn("Repository is very large; the file list from the GitHub API is truncated and will be filtered further.");
    }
    
    // 3. Filter files to fetch
    const supportedExtensions = ['.py', '.md', '.txt', '.json', '.yml', '.css', '.js', '.ts', '.tsx', '.html', '.svg', '.png', '.jpg', '.jpeg', '.gif'];
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg'];
    
    let filesToFetch = treeData.tree.filter((node: any) => 
        node.type === 'blob' && node.size > 0 && node.size < 1000000 && // Files over 1MB can't be fetched via this API
        supportedExtensions.some(ext => node.path.endsWith(ext))
    );

    if (filesToFetch.length > MAX_GITHUB_FILES_TO_FETCH) {
        console.warn(`Repo has ${filesToFetch.length} supported files. Fetching a subset of ${MAX_GITHUB_FILES_TO_FETCH} to avoid rate limits.`);
        filesToFetch = filesToFetch.slice(0, MAX_GITHUB_FILES_TO_FETCH);
    }
    
    // 4. Fetch each file's content sequentially to avoid rate limiting
    const projectFiles: ProjectFile[] = [];
    for (const fileNode of filesToFetch) {
        try {
            const contentResponse = await fetch(fileNode.url);

            if (contentResponse.status === 403) {
                 console.warn(`GitHub API rate limit likely hit while fetching file content. Stopping file fetch. Partial project loaded.`);
                 break; // Stop fetching more files
            }

            if (!contentResponse.ok) {
                console.error(`Failed to fetch content for ${fileNode.path} (Status: ${contentResponse.status})`);
                continue;
            }
            
            const blobData = await contentResponse.json();
            if (blobData.encoding !== 'base64' || typeof blobData.content !== 'string') {
                console.warn(`Content for ${fileNode.path} was not base64 encoded or was empty, skipping.`);
                continue;
            }

            const isImage = imageExtensions.some(ext => fileNode.path.endsWith(ext));

            if (isImage) {
                const mimeType = getMimeTypeFromPath(fileNode.path);
                const dataUrl = `data:${mimeType};base64,${blobData.content}`;
                projectFiles.push({ path: fileNode.path, content: dataUrl });
            } else {
                const content = atob(blobData.content);
                projectFiles.push({ path: fileNode.path, content });
            }

        } catch (error) {
            console.error(`Error processing file ${fileNode.path}:`, error);
        }
    }

    const failedCount = filesToFetch.length - projectFiles.length;
    if (failedCount > 0) {
        console.warn(`${failedCount} files failed to download or were skipped.`);
    }

    if (projectFiles.length === 0 && filesToFetch.length > 0) {
        throw new Error("All file fetches failed. This is likely due to GitHub API rate limiting. Please wait a while before trying again.");
    }

    return projectFiles;
}

export const fileSystemService = {
    processFileList,
    downloadFile,
    fetchFilesFromGitHubRepo,
};
